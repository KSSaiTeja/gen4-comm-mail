import React from "react";
import InactiveEmailBase, {
  type InactiveEmailBaseProps,
} from "./BaseEmail";

type Props = Omit<
  InactiveEmailBaseProps,
  "metaTitle" | "bannerKey" | "heroTitle" | "heroBody" | "ctas"
>;

const InactiveFiveDaysToGoEmail = (props: Props = {}) => (
  <InactiveEmailBase
    metaTitle="Gift a subscription — bring someone into smarter investing"
    bannerKey="banner5DaysToGo"
    heroTitle="Gift a subscription, restart your own journey"
    heroBody={[
      "Share smarter investing with someone close to you and get rewarded for coming back. When you gift a Savart subscription and rejoin the waitlist, we boost your Savart Coins and add extra Spinwheel spins.",
      "It’s the easiest way to restart your own plan while introducing Gen4 to someone who needs it.",
    ]}
    highlights={[
      {
        title: "Double impact rewards",
        description:
          "Gift a subscription and your own waitlist entry unlocks more Savart Coins plus additional Spinwheel chances.",
      },
      {
        title: "A meaningful restart",
        description:
          "Return to the Savart way of investing with renewed confidence — and help someone else begin with the right guidance.",
      },
    ]}
    supportingCopy={[
      "Rejoin the waitlist now to claim your boosted rewards and secure your launch position.",
    ]}
    ctas={[{ type: "waitlist", label: "Join the waitlist again" }]}
    {...props}
  />
);

export default InactiveFiveDaysToGoEmail;

