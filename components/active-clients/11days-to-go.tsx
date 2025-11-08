import React from "react";
import ActiveEmailBase, {
  type ActiveEmailBaseProps,
} from "./BaseEmail";

type Props = Omit<
  ActiveEmailBaseProps,
  "metaTitle" | "bannerKey" | "heroTitle" | "heroBody" | "ctas"
>;

const ActiveElevenDaysToGoEmail = (props: Props = {}) => (
  <ActiveEmailBase
    metaTitle="Smarter portfolio reviews powered by Savart Gen 4"
    bannerKey="banner6DaysToGo"
    heroEyebrow="Portfolio Intelligence"
    heroTitle="Smarter portfolio reviews are on the way"
    heroBody={[
      "Gen4 introduces an interactive Portfolio Review that breaks complexity into focused recommendations. See suggested rebalances, mitigation ideas and projected outcomes — in plain language.",
      "Run it whenever you want a quick pulse check. The experience meets you where you are, and keeps you aligned to your goals in minutes.",
    ]}
    highlights={[
      {
        title: "Actionable insights",
        description:
          "Rebalance prompts and mitigation plans are prioritised by impact and effort so you know what matters first.",
      },
      {
        title: "Clear outcomes",
        description:
          "Understand the projected effect of each move before committing — clarity without overwhelm.",
      },
    ]}
    supportingCopy={[
      "No action needed yet; the feature appears in-app automatically after the update. Just be ready to explore.",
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

export default ActiveElevenDaysToGoEmail;

