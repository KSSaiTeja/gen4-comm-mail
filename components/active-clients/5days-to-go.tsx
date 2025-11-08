import React from "react";
import ActiveEmailBase, {
  type ActiveEmailBaseProps,
} from "./BaseEmail";

type Props = Omit<
  ActiveEmailBaseProps,
  "metaTitle" | "bannerKey" | "heroTitle" | "heroBody" | "ctas"
>;

const ActiveFiveDaysToGoEmail = (props: Props = {}) => (
  <ActiveEmailBase
    metaTitle="What to expect — Gen4 newsletter & first-use tips"
    bannerKey="banner3DaysToGo"
    heroEyebrow="First-Use Guidance"
    heroTitle="Gen4 newsletter & first-use tips are coming"
    heroBody={[
      "To help you get the most from the rollout, we’re launching a short weekly Gen4 newsletter packed with product tips, market context and how-to moments.",
      "Edition one ships on launch day. Expect quick reads, snackable walkthroughs and insider shortcuts tailored to current subscribers.",
    ]}
    highlights={[
      {
        title: "Stay in the loop",
        description:
          "Get a curated update every week with feature spotlights, strategy nudges and platform upgrades.",
      },
      {
        title: "Faster onboarding",
        description:
          "Use the newsletter to master each feature without leaving the app — each tip links straight to the experience.",
      },
    ]}
    supportingCopy={[
      "Open the app anytime to see teaser cards and pre-register for the newsletter if you’d like early access resources.",
    ]}
    ctas={[
      {
        label: "Check your update status",
        hrefType: "open-app",
      },
    ]}
    {...props}
  />
);

export default ActiveFiveDaysToGoEmail;

