import React from "react";
import InactiveEmailBase, {
  type InactiveEmailBaseProps,
} from "./BaseEmail";

type Props = Omit<
  InactiveEmailBaseProps,
  "metaTitle" | "bannerKey" | "heroTitle" | "heroBody" | "ctas"
>;

const InactiveLaunchDayEmail = (props: Props = {}) => (
  <InactiveEmailBase
    metaTitle="Savart Gen4 is live — rejoin now and claim your reward"
    bannerKey="banner1DayToGo"
    heroTitle="Savart Gen4 is live — claim your launch reward"
    heroBody={[
      "Gen4 is ready for you. Renew today to spin and claim launch rewards alongside Savart Coins tailored for returning clients.",
      "Your portfolio can benefit immediately from the new Gen4 insights. Check your personalised review the moment you’re back in.",
    ]}
    highlights={[
      {
        title: "Launch rewards unlock",
        description:
          "Rejoin now for instant Spinwheel access, Savart Coins, and priority onboarding back into the platform.",
      },
      {
        title: "Fresh insights awaiting",
        description:
          "See how Gen4 evaluates your holdings and highlights missed opportunities since you left.",
      },
    ]}
    supportingCopy={[
      "Jump back in and experience the upgraded Gen4 interface, tools, and rewards curated for returning members.",
    ]}
    ctas={[
      { type: "waitlist", label: "Rejoin & renew today" },
      { type: "spinwheel", label: "Spin to claim rewards", variant: "secondary" },
    ]}
    closingLine="Welcome back,"
    {...props}
  />
);

export default InactiveLaunchDayEmail;

