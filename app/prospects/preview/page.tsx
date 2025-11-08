"use client";

import { useEffect, useState } from "react";
import { render } from "@react-email/render";
// import AppLaunchEmail from "@/components/prospects/AppLaunchEmail";
import OneDayToGoEmail from "@/components/prospects/1day-to-go";

export default function Gen4EmailPreview() {
  const [emailHtml, setEmailHtml] = useState<string>("");

  useEffect(() => {
    // Render the email component to HTML string (async)
    const renderEmail = async () => {
      try {
        const html = await render(OneDayToGoEmail()); // Will use local images for preview
        // Replace image URLs with local paths for preview
        const htmlWithLocalImages = html
          .replace(
            /https:\/\/resend-mail-test\.vercel\.app\/gen4-emails\//g,
            "/gen4-emails/",
          )
          .replace(
            /https:\/\/your-domain\.com\/gen4-emails\//g,
            "/gen4-emails/",
          );
        setEmailHtml(htmlWithLocalImages);
      } catch (error) {
        console.error("Error rendering email:", error);
      }
    };

    renderEmail();
  }, []);

  return (
    <div className="min-h-screen bg-[#0a0e27] py-8">
      <div className="max-w-4xl mx-auto px-4">
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold text-white mb-2">
            Savart Gen4 - 4 Days to Go Email
          </h1>
          <p className="text-[#64b5f6] text-lg">
            Portfolio Simulation - Premium email template
          </p>
        </div>

        {/* Email Preview Container */}
        <div className="bg-[#0f1629] rounded-lg shadow-2xl overflow-hidden border border-[#1a2342]">
          {emailHtml ? (
            <div
              dangerouslySetInnerHTML={{ __html: emailHtml }}
              style={{ width: "100%" }}
            />
          ) : (
            <div className="p-8 text-center text-[#64b5f6]">
              Loading email preview...
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
