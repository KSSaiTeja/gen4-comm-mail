import React from "react";
import ActiveEmailBase, {
  type ActiveEmailBaseProps,
} from "./BaseEmail";

type Props = Omit<
  ActiveEmailBaseProps,
  "metaTitle" | "bannerKey" | "heroTitle" | "heroBody" | "ctas"
>;

const ActiveTwoDaysToGoEmail = (props: Props = {}) => (
  <ActiveEmailBase
    metaTitle="Gen4 update coming in 2 days — be ready"
    bannerKey="banner2DaysToGo"
    heroEyebrow="Final Prep"
    heroTitle="Gen4 update coming in 2 days — be ready"
    heroBody={[
      "We’re two days out. Make sure your Savart app is updated and notifications are on — you’ll receive a guided tour the first time you open the refreshed dashboard.",
      "Take a moment now to confirm auto-updates or visit your app store to prep for launch morning.",
    ]}
    highlights={[
      {
        title: "Guided tour on launch",
        description:
          "We’ll walk you through the new dashboard, persona and portfolio review in under two minutes.",
      },
      {
        title: "Stay notification-ready",
        description:
          "Enable alerts so you don’t miss the launch ping or the rewards prompts when they go live.",
      },
    ]}
    supportingCopy={[
      "Open the app today to make sure you’re signed in and ready — no last-minute password resets required.",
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

export default ActiveTwoDaysToGoEmail;

