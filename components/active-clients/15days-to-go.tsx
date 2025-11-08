import React from "react";
import ActiveEmailBase, {
  type ActiveEmailBaseProps,
} from "./BaseEmail";

type Props = Omit<
  ActiveEmailBaseProps,
  "metaTitle" | "bannerKey" | "heroTitle" | "heroBody" | "ctas"
>;

const ActiveFifteenDaysToGoEmail = (props: Props = {}) => (
  <ActiveEmailBase
    metaTitle="You’re first in line — Savart Gen4 is arriving in your app"
    bannerKey="banner8DaysToGo"
    heroEyebrow="Savart Gen4 Countdown"
    heroTitle="You’re first in line — Gen4 lands inside your app"
    heroBody={[
      "Thank you for being with Savart. Generation 4 will arrive as a seamless update inside the app you already use — no new signup, no migration. Over the next two weeks you’ll receive short tours and in-app prompts guiding you through what’s new.",
      "Be ready for faster dashboards, smarter portfolio tools and a refreshed rewards layer the moment the update appears.",
    ]}
    highlights={[
      {
        title: "Faster dashboards",
        description:
          "Experience cleaner layouts with prioritised insights so you can act without digging.",
      },
      {
        title: "Guided portfolio moves",
        description:
          "Portfolio Review highlights rebalances, mitigations and projected outcomes.",
      },
      {
        title: "Personalised advice",
        description:
          "Investment Personas and simulations tailor recommendations to how you invest.",
      },
      {
        title: "Rewards built-in",
        description:
          "Savart Coins and referrals reward the progress you make across Gen4.",
      },
    ]}
    supportingCopy={[
      "Ensure auto-updates are enabled to receive the upgrade seamlessly. Prefer manual control? You’ll find the update in your app store as soon as we flip the switch.",
    ]}
    ctas={[
      {
        label: "Open Savart app",
        hrefType: "open-app",
      },
    ]}
    {...props}
  />
);

export default ActiveFifteenDaysToGoEmail;

