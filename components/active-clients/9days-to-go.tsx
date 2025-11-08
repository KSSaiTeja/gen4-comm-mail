import React from "react";
import ActiveEmailBase, {
  type ActiveEmailBaseProps,
} from "./BaseEmail";

type Props = Omit<
  ActiveEmailBaseProps,
  "metaTitle" | "bannerKey" | "heroTitle" | "heroBody" | "ctas"
>;

const ActiveNineDaysToGoEmail = (props: Props = {}) => (
  <ActiveEmailBase
    metaTitle="Meet your Investment Persona — invest in alignment"
    bannerKey="banner5DaysToGo"
    heroEyebrow="Personalised Guidance"
    heroTitle="Meet your Investment Persona — invest in alignment"
    heroBody={[
      "Gen4 reveals your Investment Persona — a profile that captures how you instinctively approach money decisions. Every goal, suggestion and alert adapts to that profile so advice feels tailored, not generic.",
      "Take a minute post-update to explore your persona insights and see how they influence the plan we shape together.",
    ]}
    highlights={[
      {
        title: "Persona-driven planning",
        description:
          "Goal structures and nudges adapt to your natural behaviour, helping you stay consistent.",
      },
      {
        title: "Confidence in every move",
        description:
          "Recommendations show how they match your persona so you understand the ‘why’ behind each step.",
      },
    ]}
    supportingCopy={[
      "Update your app to unlock your persona the moment the feature goes live.",
    ]}
    ctas={[
      {
        label: "Check persona readiness",
        hrefType: "open-app",
      },
    ]}
    {...props}
  />
);

export default ActiveNineDaysToGoEmail;

