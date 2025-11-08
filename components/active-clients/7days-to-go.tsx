import React from "react";
import ActiveEmailBase, {
  type ActiveEmailBaseProps,
} from "./BaseEmail";

type Props = Omit<
  ActiveEmailBaseProps,
  "metaTitle" | "bannerKey" | "heroTitle" | "heroBody" | "ctas"
>;

const ActiveSevenDaysToGoEmail = (props: Props = {}) => (
  <ActiveEmailBase
    metaTitle="Earn more value — Savart Coins and referral perks"
    bannerKey="banner4DaysToGo"
    heroEyebrow="Rewards Preview"
    heroTitle="Earn more value with Savart Coins and referral perks"
    heroBody={[
      "A new rewards layer arrives with Gen4: Savart Coins. Earn them for key activity, referrals and learning moments inside the app.",
      "Redeem coins for subscription credits, premium content or to boost advisory sessions. We’ll walk you through the full rewards mechanics on launch inside the app.",
    ]}
    highlights={[
      {
        title: "Earn as you engage",
        description:
          "Track tasks and milestones that add to your coin balance without disrupting your flow.",
      },
      {
        title: "Refer & amplify",
        description:
          "Invite friends or family from inside the app and both of you benefit with bonus coins.",
      },
    ]}
    supportingCopy={[
      "Keep auto-updates enabled so you’re among the first to see the rewards hub.",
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

export default ActiveSevenDaysToGoEmail;

