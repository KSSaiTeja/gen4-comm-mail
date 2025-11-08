import React from "react";
import InactiveEmailBase, {
  type InactiveEmailBaseProps,
} from "./BaseEmail";

type Props = Omit<
  InactiveEmailBaseProps,
  "metaTitle" | "bannerKey" | "heroTitle" | "heroBody" | "ctas"
>;

const InactiveTwoDaysToGoEmail = (props: Props = {}) => (
  <InactiveEmailBase
    metaTitle="Refer and get rewarded — bring friends back with you"
    bannerKey="banner2DaysToGo"
    heroTitle="Refer friends, maximise your launch rewards"
    heroBody={[
      "Bring friends back to investing and unlock more for yourself. Every referral that joins the waitlist credits Savart Coins to your account and boosts the rewards available on launch day.",
      "Reactivate now to secure your place and gather the entries that multiply your Spinwheel chances.",
    ]}
    highlights={[
      {
        title: "Referral rewards that stack",
        description:
          "Each friend that signs up with your invite boosts your Savart Coin balance ahead of launch.",
      },
      {
        title: "More spins, more potential",
        description:
          "Use your referrals to maximise Spinwheel entries and put yourself first in line for launch bonuses.",
      },
    ]}
    supportingCopy={[
      "Rejoin today and share your waitlist link to start compounding rewards before Gen4 arrives.",
    ]}
    ctas={[
      { type: "waitlist", label: "Rejoin & refer friends" },
      { type: "spinwheel", label: "Spin after signup", variant: "secondary" },
    ]}
    {...props}
  />
);

export default InactiveTwoDaysToGoEmail;

