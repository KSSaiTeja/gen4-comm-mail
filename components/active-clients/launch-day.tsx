import React from "react";
import ActiveEmailBase, {
  type ActiveEmailBaseProps,
} from "./BaseEmail";

type Props = Omit<
  ActiveEmailBaseProps,
  "metaTitle" | "bannerKey" | "heroTitle" | "heroBody" | "ctas"
>;

const ActiveLaunchDayEmail = (props: Props = {}) => (
  <ActiveEmailBase
    metaTitle="Savart Gen4 is live — open your updated app now"
    bannerKey="banner1DayToGo"
    heroEyebrow="Launch Day"
    heroTitle="Savart Gen4 is live — open your updated app now"
    heroBody={[
      "Savart Generation 4 is now live inside your app. Open Savart to explore a refreshed dashboard, your personalised persona, the upgraded portfolio review and the new simulation tools.",
      "A guided tour will welcome you and highlight every upgrade in under two minutes.",
    ]}
    highlights={[
      {
        title: "Everything refreshed",
        description:
          "Dashboards, persona insights, portfolio reviews and simulations are ready for you to try today.",
      },
      {
        title: "Rewards waiting",
        description:
          "Check the rewards hub to see Savart Coins credited for your loyalty and launch participation.",
      },
    ]}
    supportingCopy={[
      "Thank you for growing with us. Dive in now and tell us what you think via the in-app feedback loop.",
    ]}
    closingLine="Thank you for being with us,"
    ctas={[
      {
        label: "Launch Savart Gen4",
        hrefType: "open-app",
      },
    ]}
    {...props}
  />
);

export default ActiveLaunchDayEmail;

