import { NextResponse } from "next/server";
import { Resend } from "resend";

import {
  EMAIL_TEMPLATES,
  type EmailTemplateDefinition,
} from "@/lib/email-templates";

const resendApiKey = process.env.RESEND_API_KEY;
const resend = resendApiKey ? new Resend(resendApiKey) : null;

type SendEmailRequest = {
  template: string;
  to: string | string[];
  from?: string;
  subject?: string;
  cc?: string | string[];
  bcc?: string | string[];
  replyTo?: string | string[];
  props?: Record<string, unknown>;
  tags?: string[];
};

type AddressList = string | string[] | undefined;

function normaliseAddressList(addresses: AddressList): string[] | undefined {
  if (!addresses) {
    return undefined;
  }

  const list = Array.isArray(addresses) ? addresses : [addresses];
  const trimmed = list.map((entry) => entry.trim()).filter(Boolean);

  return trimmed.length ? trimmed : undefined;
}

function exposeTemplateMetadata(
  template: EmailTemplateDefinition,
): Record<string, string | undefined> {
  return {
    id: template.id,
    label: template.label,
    description: template.description,
    defaultSubject: template.defaultSubject,
    defaultFrom: template.defaultFrom,
  };
}

export async function GET() {
  const templates = Object.values(EMAIL_TEMPLATES).map(exposeTemplateMetadata);
  return NextResponse.json({ templates });
}

export async function POST(request: Request) {
  if (!resend) {
    return NextResponse.json(
      { error: "RESEND_API_KEY is not configured" },
      { status: 500 },
    );
  }

  let payload: SendEmailRequest;

  try {
    payload = (await request.json()) as SendEmailRequest;
  } catch (error) {
    console.error("Invalid request body for send-email endpoint", error);

    return NextResponse.json(
      { error: "Invalid JSON payload" },
      { status: 400 },
    );
  }

  const { template: templateId, to, from, subject, cc, bcc, replyTo, props, tags } =
    payload;

  if (!templateId) {
    return NextResponse.json(
      { error: "`template` is required" },
      { status: 400 },
    );
  }

  const template = EMAIL_TEMPLATES[templateId];

  if (!template) {
    return NextResponse.json(
      {
        error: `Unknown template "${templateId}". Hit GET /api/send-email to see available templates.`,
      },
      { status: 404 },
    );
  }

  if (!to || (Array.isArray(to) && to.length === 0)) {
    return NextResponse.json(
      { error: "`to` recipient is required" },
      { status: 400 },
    );
  }

  const recipients = normaliseAddressList(to);

  if (!recipients) {
    return NextResponse.json(
      { error: "At least one valid recipient email is required" },
      { status: 400 },
    );
  }

  const ccList = normaliseAddressList(cc);
  const bccList = normaliseAddressList(bcc);
  const replyToList = normaliseAddressList(replyTo);

  try {
    const rendered = await template.render({ props });

    const defaultFrom = template.defaultFrom ?? process.env.RESEND_FROM_EMAIL;

    if (!from && !defaultFrom) {
      return NextResponse.json(
        {
          error:
            "Sender email is required. Provide `from` in the request body or configure RESEND_FROM_EMAIL.",
        },
        { status: 400 },
      );
    }

    const response = await resend.emails.send({
      from: from ?? defaultFrom!,
      to: recipients,
      cc: ccList,
      bcc: bccList,
      reply_to: replyToList,
      subject: subject ?? template.defaultSubject,
      html: rendered.html,
      text: rendered.text,
      tags,
    });

    if (response.error) {
      const { message, statusCode } = response.error;
      return NextResponse.json(
        { error: message },
        { status: statusCode ?? 500 },
      );
    }

    return NextResponse.json(
      {
        id: response.data?.id,
        template: exposeTemplateMetadata(template),
      },
      { status: 200 },
    );
  } catch (error) {
    console.error(`Failed to send email for template "${template.id}"`, error);

    return NextResponse.json(
      { error: "Failed to send email" },
      { status: 500 },
    );
  }
}


