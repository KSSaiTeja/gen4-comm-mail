import React from "react";
import ActiveEmailBase, {
  type ActiveEmailBaseProps,
} from "./BaseEmail";

type Props = Omit<
  ActiveEmailBaseProps,
  "metaTitle" | "bannerKey" | "heroTitle" | "heroBody" | "ctas"
>;

const ActiveThirteenDaysToGoEmail = (props: Props = {}) => (
  <ActiveEmailBase
    metaTitle="Faster dashboards & sharper insights — what’s new in Gen4"
    bannerKey="banner7DaysToGo"
    heroEyebrow="Product Sneak Peek"
    heroTitle="Faster dashboards & sharper insights await"
    heroBody={[
      "Gen4 reimagines your home screen around the data you act on most. Navigation is simplified, modules respond instantly, and contextual nudges keep you ahead of every change.",
      "Your existing watchlists, alerts and goals remain — only now they surface insights proactively and pair them with next steps.",
    ]}
    highlights={[
      {
        title: "Streamlined navigation",
        description:
          "Jump between dashboards, reviews and personas in a single tap — less hunting, more clarity.",
      },
      {
        title: "Always-on guidance",
        description:
          "Contextual tips and quick actions help you respond before market noise becomes a problem.",
      },
    ]}
    supportingCopy={[
      "Keep auto-updates on and you’ll see the refined dashboard as soon as the rollout reaches you.",
    ]}
    ctas={[
      {
        label: "Preview inside the app",
        hrefType: "open-app",
      },
    ]}
    {...props}
  />
);

export default ActiveThirteenDaysToGoEmail;

