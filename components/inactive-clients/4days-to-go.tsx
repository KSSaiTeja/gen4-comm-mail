import React from "react";
import InactiveEmailBase, {
  type InactiveEmailBaseProps,
} from "./BaseEmail";

type Props = Omit<
  InactiveEmailBaseProps,
  "metaTitle" | "bannerKey" | "heroTitle" | "heroBody" | "ctas"
>;

const InactiveFourDaysToGoEmail = (props: Props = {}) => (
  <InactiveEmailBase
    metaTitle="Preview Gen4 advice — no commitment, just clarity"
    bannerKey="banner4DaysToGo"
    heroTitle="Preview Gen4 advice — no commitment, just clarity"
    heroBody={[
      "Not ready to fully commit? Test-drive a simulated advice request and see how Gen4 would guide your money today.",
      "You’ll receive a concise, personalised recommendation outlining how to get your investments back on track — without any obligation.",
    ]}
    highlights={[
      {
        title: "Experience the guidance",
        description:
          "See how Gen4 analyses your portfolio and produces a clear next step before you rejoin.",
      },
      {
        title: "Claim Spinwheel entries",
        description:
          "Rejoin the community via the waitlist and your simulation unlocks Spinwheel entries for launch week.",
      },
    ]}
    supportingCopy={[
      "Get your simulation now, stay in control, and return when you’re ready — with rewards already waiting.",
    ]}
    ctas={[{ type: "waitlist", label: "Get your simulation" }]}
    {...props}
  />
);

export default InactiveFourDaysToGoEmail;

