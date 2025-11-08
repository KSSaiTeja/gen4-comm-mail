import React from "react";
import InactiveEmailBase, {
  type InactiveEmailBaseProps,
} from "./BaseEmail";

type Props = Omit<
  InactiveEmailBaseProps,
  "metaTitle" | "bannerKey" | "heroTitle" | "heroBody" | "ctas"
>;

const InactiveSevenDaysToGoEmail = (props: Props = {}) => (
  <InactiveEmailBase
    metaTitle="Your portfolio deserves a second look — Savart Gen4"
    bannerKey="banner7DaysToGo"
    heroTitle="Your portfolio deserves a second look"
    heroBody={[
      "We’ve missed you at Savart. Generation 4 brings a smarter way to review and reactivate your portfolio — real-time insights, suggested rebalances and a clear action plan tailored to your goals.",
      "Rejoin the waitlist and claim the rewards wheel made for returning clients. It’s the fastest way to pick up where you left off, with extra incentives for coming back.",
    ]}
    highlights={[
      {
        title: "Smarter portfolio review",
        description:
          "See what changed while you were away. Gen4 shows you precise opportunities to rebalance and optimise your holdings.",
      },
      {
        title: "Return rewards unlocked",
        description:
          "Waitlist entrants get Spinwheel access plus Savart Coins you can redeem toward your subscription when you come back.",
      },
    ]}
    supportingCopy={[
      "Reactivate your access and spin the wheel for exclusive rewards. We built Gen4 to make your return effortless and rewarding.",
    ]}
    ctas={[
      { type: "waitlist", label: "Reactivate & join the waitlist" },
      { type: "spinwheel", label: "Spin the rewards wheel", variant: "secondary" },
    ]}
    {...props}
  />
);

export default InactiveSevenDaysToGoEmail;

