import fs from "node:fs";
import path from "node:path";
import { renderToStaticMarkup } from "react-dom/server";
import AppLaunchEmail from "../components/prospects/AppLaunchEmail";

const doctype = "<!DOCTYPE html>";
let html = renderToStaticMarkup(AppLaunchEmail());

html = html
  // Remove React's preload hints which can trip some email platforms
  .replace(/<link rel="preload"[^>]*>/g, "")
  // Normalize attribute casing for better email client compatibility
  .replace(/cellSpacing=/g, "cellspacing=")
  .replace(/cellPadding=/g, "cellpadding=")
  .replace(/charSet=/g, "charset=")
  // Attribute selectors rely on inline styles rendered with kebab-case
  .replace(/fontSize/g, "font-size")
  .replace(/textAlign/g, "text-align")
  .replace(/maxWidth/g, "max-width")
  // Handle padding selectors with pixel pairs
  .replace(/padding: "([0-9]+px [0-9]+px)"/g, "padding: $1")
  // Clean up quoted CSS attribute selectors generated from template literals
  .replace(/\: "([0-9]+px)"/g, ": $1")
  // Ensure tables use lowercase role attr to appease legacy parsers
  .replace(/role="presentation"/g, 'role="presentation"');

const outputDir = path.resolve(process.cwd(), "emails");
fs.mkdirSync(outputDir, { recursive: true });

const styledPath = path.join(outputDir, "AppLaunchEmail.html");
fs.writeFileSync(styledPath, `${doctype}\n${html}`);

const strippedHtml = html
  .replace(/<style[\s\S]*?<\/style>/g, "")
  .replace(/\sclass="[^"]*"/g, "")
  .replace(/\s{2,}/g, " ")
  .replace(/>\s+</g, "><")
  .trim();
const inlinePath = path.join(outputDir, "AppLaunchEmail.inline.html");
fs.writeFileSync(inlinePath, `${doctype}\n${strippedHtml}`);

console.log(
  `AppLaunchEmail HTML written to:\n  - ${styledPath}\n  - ${inlinePath}`,
);
