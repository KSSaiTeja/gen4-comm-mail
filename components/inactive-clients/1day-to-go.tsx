import React from "react";
import InactiveEmailBase, {
  type InactiveEmailBaseProps,
} from "./BaseEmail";

type Props = Omit<
  InactiveEmailBaseProps,
  "metaTitle" | "bannerKey" | "heroTitle" | "heroBody" | "ctas"
>;

const InactiveOneDayToGoEmail = (props: Props = {}) => (
  <InactiveEmailBase
    metaTitle="Final chance to rejoin & claim launch rewards"
    bannerKey="banner1DayToGo"
    heroTitle="Final chance to rejoin & claim launch rewards"
    heroBody={[
      "Gen4 lands tomorrow. Rejoin the waitlist now to guarantee your Spinwheel chance and access the best renewal offers we’ll make at launch.",
      "This is your last pre-launch reminder — renew your access before the queue opens to everyone else.",
    ]}
    highlights={[
      {
        title: "Guaranteed Spinwheel entry",
        description:
          "Rejoin today and you’re locked in for launch rewards, Savart Coins, and surprise upgrades.",
      },
      {
        title: "Priority renewal offers",
        description:
          "Returning clients get first access to the most compelling renewal deals we’ll offer.",
      },
    ]}
    supportingCopy={[
      "Reactivate now so you’re ready to log in the moment Gen4 goes live.",
    ]}
    ctas={[{ type: "waitlist", label: "Reactivate today" }]}
    {...props}
  />
);

export default InactiveOneDayToGoEmail;

