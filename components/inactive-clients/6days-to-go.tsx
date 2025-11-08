import React from "react";
import InactiveEmailBase, {
  type InactiveEmailBaseProps,
} from "./BaseEmail";

type Props = Omit<
  InactiveEmailBaseProps,
  "metaTitle" | "bannerKey" | "heroTitle" | "heroBody" | "ctas"
>;

const InactiveSixDaysToGoEmail = (props: Props = {}) => (
  <InactiveEmailBase
    metaTitle="Come back and win — exclusive rewards for returning customers"
    bannerKey="banner6DaysToGo"
    heroTitle="Come back and win with extra Spinwheel chances"
    heroBody={[
      "You’ve already experienced what Savart can do. Now, because you were with us before, Gen4 gives you additional Spinwheel opportunities the moment you rejoin the waitlist.",
      "Earn Savart Coins that convert to subscription credits and stay in the running for cash rewards on launch day. The earlier you return, the more entries you lock in.",
    ]}
    highlights={[
      {
        title: "Bonus entries for returning clients",
        description:
          "Rejoining the waitlist unlocks additional Spinwheel spins reserved only for past Savart investors.",
      },
      {
        title: "Stackable Savart Coins",
        description:
          "Convert your rewards into subscription credits when you renew, or save them for future upgrades.",
      },
    ]}
    supportingCopy={[
      "Sign up now to reclaim your spot and spin right after you confirm. We want you ready for Gen4’s launch rewards before they disappear.",
    ]}
    ctas={[
      { type: "waitlist", label: "Rejoin the waitlist" },
      {
        type: "spinwheel",
        label: "Spin after signup",
        variant: "secondary",
      },
    ]}
    {...props}
  />
);

export default InactiveSixDaysToGoEmail;

