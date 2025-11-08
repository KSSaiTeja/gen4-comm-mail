import React from "react";
import InactiveEmailBase, {
  type InactiveEmailBaseProps,
} from "./BaseEmail";

type Props = Omit<
  InactiveEmailBaseProps,
  "metaTitle" | "bannerKey" | "heroTitle" | "heroBody" | "ctas"
>;

const InactiveThreeDaysToGoEmail = (props: Props = {}) => (
  <InactiveEmailBase
    metaTitle="Rediscover your investing persona — start fresh with Gen4"
    bannerKey="banner3DaysToGo"
    heroTitle="Rediscover your investing persona with Gen4"
    heroBody={[
      "Savart Gen4 now builds an Investment Persona profile that captures how you actually prefer to invest — not just what the market suggests.",
      "Rejoin the waitlist to take the persona quiz, unlock a personalised starter plan, and secure bonus Spinwheel chances reserved for returning members.",
    ]}
    highlights={[
      {
        title: "Understand your persona",
        description:
          "Discover your risk comfort, decision style, and recommended strategy so every action fits you.",
      },
      {
        title: "Launch-ready rewards",
        description:
          "Your quiz unlocks waiting rewards and ensures you’re first in line when Gen4 opens.",
      },
    ]}
    supportingCopy={[
      "Return now to align your investments with who you truly are as an investor — and enjoy the renewed perks.",
    ]}
    ctas={[{ type: "waitlist", label: "Rejoin & rediscover" }]}
    {...props}
  />
);

export default InactiveThreeDaysToGoEmail;

