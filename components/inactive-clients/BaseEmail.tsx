/* eslint-disable @next/next/no-img-element */
import React from "react";
import { getAllImageUrls } from "@/lib/email-images";

type ImageUrls = ReturnType<typeof getAllImageUrls>;

type CTAType = "waitlist" | "spinwheel";

export type CTAConfig = {
  type: CTAType;
  label: string;
  variant?: "primary" | "secondary";
};

export type HighlightBlock = {
  title: string;
  description: string;
};

export interface InactiveEmailBaseProps {
  recipientName?: string;
  waitlistUrl?: string;
  spinwheelUrl?: string;
  imageUrls?: ImageUrls;
  metaTitle: string;
  bannerKey: keyof ImageUrls;
  heroEyebrow?: string;
  heroTitle: string;
  heroBody: string[];
  highlights?: HighlightBlock[];
  supportingCopy?: string[];
  closingLine?: string;
  signOff?: string;
  ctas: CTAConfig[];
}

const linkFromType = (
  type: CTAType,
  waitlistUrl: string,
  spinwheelUrl: string,
) => {
  return type === "waitlist" ? waitlistUrl : spinwheelUrl;
};

const InactiveEmailBase = ({
  recipientName = "Valued Investor",
  waitlistUrl = "https://savart.com/waitlist",
  spinwheelUrl = "https://savart.com/spinwheel",
  imageUrls,
  metaTitle,
  bannerKey,
  heroEyebrow,
  heroTitle,
  heroBody,
  highlights,
  supportingCopy,
  closingLine = "Welcome back soon,",
  signOff = "Team Savart",
  ctas,
}: InactiveEmailBaseProps) => {
  const images = imageUrls || getAllImageUrls();
  const bannerSrc = images[bannerKey] ?? images.banner7DaysToGo;

  return (
    <html>
      {/* eslint-disable-next-line @next/next/no-head-element */}
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta httpEquiv="X-UA-Compatible" content="IE=edge" />
        <meta name="x-apple-disable-message-reformatting" />
        <title>{metaTitle}</title>
        <style>
          {`
            body {
              margin: 0;
              padding: 0;
              background-color: #050505;
              font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
              -webkit-font-smoothing: antialiased;
              -moz-osx-font-smoothing: grayscale;
            }
            table {
              border-spacing: 0;
              border-collapse: collapse;
            }
            a {
              color: inherit;
              text-decoration: none;
            }
            img {
              border: 0;
              outline: none;
              display: block;
            }
            .container {
              width: 100%;
              max-width: 650px;
              margin: 0 auto;
            }
            .mobile-padding {
              padding: 54px 40px 46px 40px;
            }
            .hero-card {
              background: linear-gradient(135deg, rgba(118, 198, 255, 0.12) 0%, rgba(22, 58, 92, 0.2) 100%);
              border: 1px solid rgba(118, 198, 255, 0.22);
              border-radius: 32px;
              padding: 44px 38px;
              text-align: center;
              margin-bottom: 46px;
            }
            .hero-title {
              font-size: 36px;
              line-height: 1.25;
              color: #ffffff;
              margin: 0 0 24px 0;
              font-weight: 700;
              letter-spacing: -0.3px;
            }
            .hero-body {
              margin: 0 0 22px 0;
              color: #d0e0f1;
              font-size: 18px;
              line-height: 1.6;
            }
            .eyebrow {
              color: #96b9d8;
              text-transform: uppercase;
              letter-spacing: 1.6px;
              font-size: 13px;
              margin: 0 0 18px 0;
            }
            .cta-table {
              margin: 0 auto 16px auto;
            }
            .cta-button {
              display: block;
              padding: 18px 44px;
              font-size: 16px;
              font-weight: 600;
              border-radius: 999px;
              letter-spacing: 0.5px;
            }
            .cta-primary {
              background: linear-gradient(135deg, #76c6ff 0%, #64b5f6 100%);
              color: #050505;
            }
            .cta-secondary {
              border: 1px solid rgba(118, 198, 255, 0.35);
              color: #76c6ff;
              background-color: transparent;
            }
            .highlight-card {
              background: rgba(9, 25, 40, 0.82);
              border: 1px solid rgba(118, 198, 255, 0.16);
              border-radius: 26px;
              padding: 30px;
              margin-bottom: 24px;
            }
            .highlight-card h3 {
              margin: 0 0 12px 0;
              color: #ffffff;
              font-size: 20px;
            }
            .highlight-card p {
              margin: 0;
              color: #c7d6e4;
              line-height: 1.6;
              font-size: 16px;
            }
            .supporting-copy p {
              color: #b5c6d8;
              font-size: 16px;
              line-height: 1.6;
              margin: 0 0 18px 0;
            }
            @media only screen and (max-width: 600px) {
              .mobile-padding {
                padding: 40px 20px !important;
              }
              .hero-card {
                padding: 34px 24px !important;
              }
              .hero-title {
                font-size: 30px !important;
              }
              .hero-body {
                font-size: 16px !important;
              }
              .cta-button {
                width: calc(100% - 12px) !important;
                padding: 16px 24px !important;
              }
              .highlight-card {
                padding: 26px 22px !important;
              }
            }
          `}
        </style>
      </head>
      <body style={{ margin: 0, padding: 0, backgroundColor: "#050505" }}>
        <table
          role="presentation"
          width="100%"
          cellPadding="0"
          cellSpacing="0"
          style={{ backgroundColor: "#050505" }}
        >
          <tbody>
            <tr>
              <td align="center">
                <table
                  role="presentation"
                  width={650}
                  className="container"
                  cellPadding="0"
                  cellSpacing="0"
                >
                  <tbody>
                    <tr>
                      <td
                        className="mobile-padding"
                        style={{ padding: "54px 40px 46px 40px" }}
                      >
                        <div style={{ textAlign: "center", marginBottom: "28px" }}>
                          <img
                            src={images.logo}
                            alt="Savart Logo"
                            width={135}
                            height={42}
                            style={{
                              width: "135px",
                              height: "42px",
                              margin: "0 auto",
                            }}
                            loading="eager"
                          />
                        </div>

                        <div style={{ textAlign: "center", marginBottom: "44px" }}>
                          <img
                            src={bannerSrc}
                            alt="Savart Countdown"
                            width={600}
                            height="auto"
                            style={{
                              width: "100%",
                              maxWidth: "600px",
                              margin: "0 auto",
                              height: "auto",
                              imageRendering: "crisp-edges",
                            }}
                            loading="eager"
                          />
                        </div>

                        <div className="hero-card">
                          {heroEyebrow ? (
                            <p className="eyebrow">{heroEyebrow}</p>
                          ) : null}
                          <p
                            style={{
                              color: "#b9cbe0",
                              margin: "0 0 16px 0",
                              fontSize: "17px",
                            }}
                          >
                            Hi {recipientName},
                          </p>
                          <h1 className="hero-title">{heroTitle}</h1>
                          {heroBody.map((paragraph, index) => (
                            <p key={index} className="hero-body">
                              {paragraph}
                            </p>
                          ))}
                          {ctas.map((cta, index) => {
                            const url = linkFromType(
                              cta.type,
                              waitlistUrl,
                              spinwheelUrl,
                            );
                            const isPrimary = cta.variant !== "secondary";

                            return (
                              <table
                                key={`${cta.label}-${index}`}
                                role="presentation"
                                align="center"
                                cellPadding="0"
                                cellSpacing="0"
                                className="cta-table"
                              >
                                <tbody>
                                  <tr>
                                    <td
                                      align="center"
                                      style={{
                                        borderRadius: "999px",
                                        background: isPrimary
                                          ? "linear-gradient(135deg, #76c6ff 0%, #64b5f6 100%)"
                                          : "transparent",
                                        border: isPrimary
                                          ? undefined
                                          : "1px solid rgba(118, 198, 255, 0.35)",
                                      }}
                                    >
                                      <a
                                        href={url}
                                        className={`cta-button ${
                                          isPrimary ? "cta-primary" : "cta-secondary"
                                        }`}
                                      >
                                        {cta.label}
                                      </a>
                                    </td>
                                  </tr>
                                </tbody>
                              </table>
                            );
                          })}
                        </div>

                        {highlights?.map((highlight, index) => (
                          <div key={index} className="highlight-card">
                            <h3>{highlight.title}</h3>
                            <p>{highlight.description}</p>
                          </div>
                        ))}

                        {supportingCopy ? (
                          <div className="supporting-copy">
                            {supportingCopy.map((paragraph, index) => (
                              <p key={index}>{paragraph}</p>
                            ))}
                          </div>
                        ) : null}

                        <div style={{ marginTop: "38px", textAlign: "center" }}>
                          <p
                            style={{
                              color: "#7d8fa4",
                              fontSize: "15px",
                              lineHeight: "1.6",
                              margin: "0 0 10px 0",
                            }}
                          >
                            {closingLine}
                          </p>
                          <p
                            style={{
                              color: "#cfe0ff",
                              fontSize: "16px",
                              fontWeight: 600,
                              margin: 0,
                            }}
                          >
                            {signOff}
                          </p>
                        </div>

                        <table
                          role="presentation"
                          width="100%"
                          cellPadding="0"
                          cellSpacing="0"
                          style={{ marginTop: "32px" }}
                        >
                          <tbody>
                            <tr>
                              <td
                                style={{
                                  borderTop: "1px solid rgba(118, 198, 255, 0.15)",
                                  paddingTop: "22px",
                                  textAlign: "center",
                                }}
                              >
                                <p
                                  style={{
                                    color: "#5b6a7e",
                                    fontSize: "13px",
                                    margin: 0,
                                  }}
                                >
                                  Savart Investments · Hyderabad · Telangana
                                </p>
                              </td>
                            </tr>
                          </tbody>
                        </table>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </td>
            </tr>
          </tbody>
        </table>
      </body>
    </html>
  );
};

export default InactiveEmailBase;

