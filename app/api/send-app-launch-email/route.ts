import { NextResponse } from "next/server";
import { Resend } from "resend";
import { render } from "@react-email/render";

import AppLaunchEmail from "@/components/prospects/AppLaunchEmail";
import { getAllImageUrls } from "@/lib/email-images";

const resendApiKey = process.env.RESEND_API_KEY;

const resend = resendApiKey ? new Resend(resendApiKey) : null;

type SendAppLaunchEmailPayload = {
  to: string | string[];
  subject?: string;
  from?: string;
};

export async function POST(request: Request) {
  if (!resend) {
    return NextResponse.json(
      { error: "RESEND_API_KEY is not configured" },
      { status: 500 },
    );
  }

  let payload: SendAppLaunchEmailPayload;

  try {
    payload = await request.json();
  } catch (error) {
    console.error("Invalid request body for App Launch email", error);
    return NextResponse.json(
      { error: "Invalid JSON payload" },
      { status: 400 },
    );
  }

  const { to, subject, from } = payload;

  if (!to || (Array.isArray(to) && to.length === 0)) {
    return NextResponse.json(
      { error: "Recipient email address is required" },
      { status: 400 },
    );
  }

  const normalizedRecipients = Array.isArray(to) ? to : [to];

  try {
    const imageUrls = getAllImageUrls();
    const emailComponent = AppLaunchEmail(imageUrls);
    const html = await render(emailComponent);
    const text = await render(emailComponent, { plainText: true });

    const defaultFrom = process.env.RESEND_FROM_EMAIL;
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
      to: normalizedRecipients,
      subject: subject ?? "Savart Gen4 Launch - Your Future of Investing",
      html,
      text,
    });

    if (response.error) {
      return NextResponse.json(
        { error: response.error.message },
        { status: response.error.statusCode ?? 500 },
      );
    }

    return NextResponse.json({ id: response.data?.id }, { status: 200 });
  } catch (error) {
    console.error("Failed to send App Launch email", error);

    return NextResponse.json(
      { error: "Failed to send email" },
      { status: 500 },
    );
  }
}