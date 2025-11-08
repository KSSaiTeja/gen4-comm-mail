import { render } from "@react-email/render";
import type { ReactElement } from "react";

import AppLaunchEmail from "@/components/prospects/AppLaunchEmail";
import OneDayToGoEmail from "@/components/prospects/1day-to-go";
import FourDaysToGoEmail from "@/components/prospects/2days-to-go";
import FiveDaysToGoEmail from "@/components/prospects/3days-to-go";
import SixDaysToGoEmail from "@/components/prospects/4days-to-go";
import EightDaysToGoEmail from "@/components/prospects/5days-to-go";
import RewardsTeaserEmail from "@/components/prospects/6days-to-go";
import SevenDaysToGoEmail from "@/components/prospects/7days-to-go";
import InactiveLaunchDayEmail from "@/components/inactive-clients/launch-day";
import InactiveOneDayToGoEmail from "@/components/inactive-clients/1day-to-go";
import InactiveTwoDaysToGoEmail from "@/components/inactive-clients/2days-to-go";
import InactiveThreeDaysToGoEmail from "@/components/inactive-clients/3days-to-go";
import InactiveFourDaysToGoEmail from "@/components/inactive-clients/4days-to-go";
import InactiveFiveDaysToGoEmail from "@/components/inactive-clients/5days-to-go";
import InactiveSixDaysToGoEmail from "@/components/inactive-clients/6days-to-go";
import InactiveSevenDaysToGoEmail from "@/components/inactive-clients/7days-to-go";
import ActiveFifteenDaysToGoEmail from "@/components/active-clients/15days-to-go";
import ActiveThirteenDaysToGoEmail from "@/components/active-clients/13days-to-go";
import ActiveElevenDaysToGoEmail from "@/components/active-clients/11days-to-go";
import ActiveNineDaysToGoEmail from "@/components/active-clients/9days-to-go";
import ActiveSevenDaysToGoEmail from "@/components/active-clients/7days-to-go";
import ActiveFiveDaysToGoEmail from "@/components/active-clients/5days-to-go";
import ActiveTwoDaysToGoEmail from "@/components/active-clients/2days-to-go";
import ActiveLaunchDayEmail from "@/components/active-clients/launch-day";
import { getAllImageUrls } from "@/lib/email-images";

type RenderedEmail = {
  html: string;
  text: string;
};

type TemplateContext = {
  props?: Record<string, unknown>;
};

export type EmailTemplateDefinition = {
  id: string;
  label: string;
  description?: string;
  defaultSubject: string;
  defaultFrom?: string;
  render: (context: TemplateContext) => Promise<RenderedEmail>;
};

async function renderEmail(element: ReactElement): Promise<RenderedEmail> {
  const html = await render(element);
  const text = await render(element, { plainText: true });
  return { html, text };
}

function extractProps<TProps>(contextProps: TemplateContext["props"]): TProps {
  return (contextProps ?? {}) as TProps;
}

export const EMAIL_TEMPLATES: Record<string, EmailTemplateDefinition> = {
  "app-launch": {
    id: "app-launch",
    label: "App Launch Announcement",
    description:
      "High-impact launch announcement introducing the Savart Gen4 mobile app.",
    defaultSubject: "Savart Gen4 Launch - Your Future of Investing",
    defaultFrom: process.env.RESEND_FROM_EMAIL,
    render: async ({ props }) => {
      const imageOverrides = (props?.imageUrls ??
        props?.images) as ReturnType<typeof getAllImageUrls> | undefined;
      const images = imageOverrides ?? getAllImageUrls();
      const element = AppLaunchEmail(images);
      return renderEmail(element);
    },
  },
  "prospect-7-days": {
    id: "prospect-7-days",
    label: "Prospect Sequence – 7 Days To Go",
    description:
      "Early teaser inviting prospects to the waitlist and rewarding referrals.",
    defaultSubject: "Earn Savart Coins — Invite Friends & Multiply Rewards",
    render: async ({ props }) => {
      const templateProps = extractProps<Parameters<
        typeof SevenDaysToGoEmail
      >[0]>(props);
      const element = SevenDaysToGoEmail(templateProps);
      return renderEmail(element);
    },
  },
  "prospect-6-days": {
    id: "prospect-6-days",
    label: "Prospect Sequence – 6 Days To Go",
    description: "Rewards teaser email highlighting benefits and loyalty tiers.",
    defaultSubject: "Unlock Savart Coins & Tiered Rewards With Gen4",
    render: async ({ props }) => {
      const templateProps = extractProps<Parameters<
        typeof RewardsTeaserEmail
      >[0]>(props);
      const element = RewardsTeaserEmail(templateProps);
      return renderEmail(element);
    },
  },
  "prospect-5-days": {
    id: "prospect-5-days",
    label: "Prospect Sequence – 5 Days To Go",
    description:
      "Experience-focused email showing off the Gen4 interface and portfolio tools.",
    defaultSubject: "Experience Savart Gen4 — Your Portfolio’s Best Ally",
    render: async ({ props }) => {
      const templateProps = extractProps<Parameters<
        typeof EightDaysToGoEmail
      >[0]>(props);
      const element = EightDaysToGoEmail(templateProps);
      return renderEmail(element);
    },
  },
  "prospect-4-days": {
    id: "prospect-4-days",
    label: "Prospect Sequence – 4 Days To Go",
    description:
      "Value-driven email framing the final stretch before Gen4 availability.",
    defaultSubject: "4 Days To Gen4 — Maximise Your Investing Edge",
    render: async ({ props }) => {
      const templateProps = extractProps<Parameters<
        typeof SixDaysToGoEmail
      >[0]>(props);
      const element = SixDaysToGoEmail(templateProps);
      return renderEmail(element);
    },
  },
  "prospect-3-days": {
    id: "prospect-3-days",
    label: "Prospect Sequence – 3 Days To Go",
    description:
      "Countdown email emphasising urgency with feature highlights and testimonials.",
    defaultSubject: "3 Days Left — Secure Your Spot For Savart Gen4",
    render: async ({ props }) => {
      const templateProps = extractProps<Parameters<
        typeof FiveDaysToGoEmail
      >[0]>(props);
      const element = FiveDaysToGoEmail(templateProps);
      return renderEmail(element);
    },
  },
  "prospect-2-days": {
    id: "prospect-2-days",
    label: "Prospect Sequence – 2 Days To Go",
    description:
      "Final pre-launch push with portfolio simulation call-to-action.",
    defaultSubject: "2 Days To Gen4 — Test Your Portfolio Today",
    render: async ({ props }) => {
      const templateProps = extractProps<Parameters<
        typeof FourDaysToGoEmail
      >[0]>(props);
      const element = FourDaysToGoEmail(templateProps);
      return renderEmail(element);
    },
  },
  "prospect-1-day": {
    id: "prospect-1-day",
    label: "Prospect Sequence – 1 Day To Go",
    description:
      "Final reminder with launch rewards CTAs for waitlist and spin wheel.",
    defaultSubject:
      "Last chance to spin & secure launch rewards — Gen4 lands soon",
    render: async ({ props }) => {
      const templateProps = extractProps<Parameters<
        typeof OneDayToGoEmail
      >[0]>(props);
      const element = OneDayToGoEmail(templateProps);
      return renderEmail(element);
    },
  },
  "inactive-7-days": {
    id: "inactive-7-days",
    label: "Inactive Clients – 7 Days To Go",
    description:
      "Re-engagement note highlighting smarter portfolio reviews for lapsed clients.",
    defaultSubject:
      "Your portfolio deserves a second look — Savart Gen4 can help",
    render: async ({ props }) => {
      const templateProps = extractProps<Parameters<
        typeof InactiveSevenDaysToGoEmail
      >[0]>(props);
      const element = InactiveSevenDaysToGoEmail(templateProps);
      return renderEmail(element);
    },
  },
  "inactive-6-days": {
    id: "inactive-6-days",
    label: "Inactive Clients – 6 Days To Go",
    description:
      "Rewards-focused message with bonus Spinwheel entries for returning users.",
    defaultSubject: "Come back and win — exclusive rewards for returning customers",
    render: async ({ props }) => {
      const templateProps = extractProps<Parameters<
        typeof InactiveSixDaysToGoEmail
      >[0]>(props);
      const element = InactiveSixDaysToGoEmail(templateProps);
      return renderEmail(element);
    },
  },
  "inactive-5-days": {
    id: "inactive-5-days",
    label: "Inactive Clients – 5 Days To Go",
    description:
      "Gift-focused email encouraging return alongside boosting someone else’s investing journey.",
    defaultSubject: "Gift a subscription — bring someone into smarter investing",
    render: async ({ props }) => {
      const templateProps = extractProps<Parameters<
        typeof InactiveFiveDaysToGoEmail
      >[0]>(props);
      const element = InactiveFiveDaysToGoEmail(templateProps);
      return renderEmail(element);
    },
  },
  "inactive-4-days": {
    id: "inactive-4-days",
    label: "Inactive Clients – 4 Days To Go",
    description:
      "Low-commitment simulation to showcase Gen4 guidance before renewing.",
    defaultSubject: "Preview Gen4 advice — no commitment, just clarity",
    render: async ({ props }) => {
      const templateProps = extractProps<Parameters<
        typeof InactiveFourDaysToGoEmail
      >[0]>(props);
      const element = InactiveFourDaysToGoEmail(templateProps);
      return renderEmail(element);
    },
  },
  "inactive-3-days": {
    id: "inactive-3-days",
    label: "Inactive Clients – 3 Days To Go",
    description:
      "Persona-driven message inviting clients to rediscover their investing style.",
    defaultSubject: "Rediscover your investing persona — start fresh with Gen4",
    render: async ({ props }) => {
      const templateProps = extractProps<Parameters<
        typeof InactiveThreeDaysToGoEmail
      >[0]>(props);
      const element = InactiveThreeDaysToGoEmail(templateProps);
      return renderEmail(element);
    },
  },
  "inactive-2-days": {
    id: "inactive-2-days",
    label: "Inactive Clients – 2 Days To Go",
    description:
      "Referral-led reminder rewarding returning users for bringing friends back.",
    defaultSubject: "Refer and get rewarded — bring friends back with you",
    render: async ({ props }) => {
      const templateProps = extractProps<Parameters<
        typeof InactiveTwoDaysToGoEmail
      >[0]>(props);
      const element = InactiveTwoDaysToGoEmail(templateProps);
      return renderEmail(element);
    },
  },
  "inactive-1-day": {
    id: "inactive-1-day",
    label: "Inactive Clients – 1 Day To Go",
    description:
      "Final reactivation push highlighting guaranteed launch rewards.",
    defaultSubject: "Final chance to rejoin & claim launch rewards",
    render: async ({ props }) => {
      const templateProps = extractProps<Parameters<
        typeof InactiveOneDayToGoEmail
      >[0]>(props);
      const element = InactiveOneDayToGoEmail(templateProps);
      return renderEmail(element);
    },
  },
  "inactive-launch-day": {
    id: "inactive-launch-day",
    label: "Inactive Clients – Launch Day",
    description:
      "Launch announcement inviting inactive clients to renew and claim rewards.",
    defaultSubject: "Savart Gen4 is live — rejoin now and claim your reward",
    render: async ({ props }) => {
      const templateProps = extractProps<Parameters<
        typeof InactiveLaunchDayEmail
      >[0]>(props);
      const element = InactiveLaunchDayEmail(templateProps);
      return renderEmail(element);
    },
  },
  "active-15-days": {
    id: "active-15-days",
    label: "Active Clients – 15 Days To Go",
    description:
      "Early heads-up for current subscribers covering the upcoming Gen4 app update.",
    defaultSubject: "You’re first in line — Savart Gen4 is arriving in your app",
    render: async ({ props }) => {
      const templateProps = extractProps<Parameters<
        typeof ActiveFifteenDaysToGoEmail
      >[0]>(props);
      const element = ActiveFifteenDaysToGoEmail(templateProps);
      return renderEmail(element);
    },
  },
  "active-13-days": {
    id: "active-13-days",
    label: "Active Clients – 13 Days To Go",
    description:
      "Highlights faster dashboards and navigation improvements for existing users.",
    defaultSubject: "Faster dashboards & sharper insights — what’s new in Gen4",
    render: async ({ props }) => {
      const templateProps = extractProps<Parameters<
        typeof ActiveThirteenDaysToGoEmail
      >[0]>(props);
      const element = ActiveThirteenDaysToGoEmail(templateProps);
      return renderEmail(element);
    },
  },
  "active-11-days": {
    id: "active-11-days",
    label: "Active Clients – 11 Days To Go",
    description:
      "Introduces the new interactive portfolio review for active subscribers.",
    defaultSubject: "Smarter portfolio reviews powered by Savart Gen 4",
    render: async ({ props }) => {
      const templateProps = extractProps<Parameters<
        typeof ActiveElevenDaysToGoEmail
      >[0]>(props);
      const element = ActiveElevenDaysToGoEmail(templateProps);
      return renderEmail(element);
    },
  },
  "active-9-days": {
    id: "active-9-days",
    label: "Active Clients – 9 Days To Go",
    description:
      "Focuses on Investment Persona personalisation for current members.",
    defaultSubject: "Meet your Investment Persona — invest in alignment",
    render: async ({ props }) => {
      const templateProps = extractProps<Parameters<
        typeof ActiveNineDaysToGoEmail
      >[0]>(props);
      const element = ActiveNineDaysToGoEmail(templateProps);
      return renderEmail(element);
    },
  },
  "active-7-days": {
    id: "active-7-days",
    label: "Active Clients – 7 Days To Go",
    description:
      "Rewards preview detailing Savart Coins and referral perks.",
    defaultSubject: "Earn more value — Savart Coins and referral perks",
    render: async ({ props }) => {
      const templateProps = extractProps<Parameters<
        typeof ActiveSevenDaysToGoEmail
      >[0]>(props);
      const element = ActiveSevenDaysToGoEmail(templateProps);
      return renderEmail(element);
    },
  },
  "active-5-days": {
    id: "active-5-days",
    label: "Active Clients – 5 Days To Go",
    description:
      "Promotes the Gen4 newsletter and first-use tips.",
    defaultSubject: "What to expect — Gen4 newsletter & first-use tips",
    render: async ({ props }) => {
      const templateProps = extractProps<Parameters<
        typeof ActiveFiveDaysToGoEmail
      >[0]>(props);
      const element = ActiveFiveDaysToGoEmail(templateProps);
      return renderEmail(element);
    },
  },
  "active-2-days": {
    id: "active-2-days",
    label: "Active Clients – 2 Days To Go",
    description:
      "Final reminder for subscribers to prep devices before the update.",
    defaultSubject: "Gen4 update coming in 2 days — be ready",
    render: async ({ props }) => {
      const templateProps = extractProps<Parameters<
        typeof ActiveTwoDaysToGoEmail
      >[0]>(props);
      const element = ActiveTwoDaysToGoEmail(templateProps);
      return renderEmail(element);
    },
  },
  "active-launch-day": {
    id: "active-launch-day",
    label: "Active Clients – Launch Day",
    description:
      "Launch announcement guiding current subscribers to explore the update.",
    defaultSubject: "Savart Gen4 is live — open your updated app now",
    render: async ({ props }) => {
      const templateProps = extractProps<Parameters<
        typeof ActiveLaunchDayEmail
      >[0]>(props);
      const element = ActiveLaunchDayEmail(templateProps);
      return renderEmail(element);
    },
  },
};

export type EmailTemplateId = keyof typeof EMAIL_TEMPLATES;


