/* eslint-disable @next/next/no-img-element */
import React from "react";
import { getAllImageUrls } from "@/lib/email-images";

// Premium 1 Day to Go Email for Savart Gen4
// Mirrors design language from the countdown sequence with focused final CTA

type ImageUrls = ReturnType<typeof getAllImageUrls>;

interface OneDayToGoEmailProps {
  recipientName?: string;
  waitlistUrl?: string;
  spinwheelUrl?: string;
  imageUrls?: ImageUrls;
}

const OneDayToGoEmail = ({
  recipientName = "Valued Supporter",
  waitlistUrl = "https://savart.com/waitlist",
  spinwheelUrl = "https://savart.com/spinwheel",
  imageUrls,
}: OneDayToGoEmailProps = {}) => {
  const images = imageUrls || getAllImageUrls();

  return (
    <html>
      {/* eslint-disable-next-line @next/next/no-head-element */}
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta httpEquiv="X-UA-Compatible" content="IE=edge" />
        <meta name="x-apple-disable-message-reformatting" />
        <title>
          Last Chance to Secure Savart Gen4 launch rewards — Savart
        </title>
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
            }

            img {
              border: 0;
              outline: none;
              text-decoration: none;
            }

            .container {
              width: 100%;
              max-width: 650px;
              margin: 0 auto;
            }

            .mobile-padding {
              padding: 56px 40px 48px 40px;
            }

            .hero-title {
              font-size: 38px;
              line-height: 1.25;
            }

            .hero-subtitle {
              font-size: 18px;
              line-height: 1.6;
            }

            .cta-button {
              display: inline-block;
              padding: 18px 42px;
              border-radius: 999px;
              font-size: 16px;
              font-weight: 600;
              letter-spacing: 0.5px;
              text-decoration: none;
            }

            .primary-btn {
              background: linear-gradient(135deg, #76c6ff 0%, #64b5f6 100%);
              color: #050505;
            }

            .secondary-btn {
              border: 1px solid rgba(118, 198, 255, 0.35);
              color: #76c6ff;
            }

            .detail-card {
              background: rgba(9, 25, 40, 0.8);
              border: 1px solid rgba(118, 198, 255, 0.18);
              border-radius: 28px;
              padding: 32px;
              margin-bottom: 26px;
            }

            .detail-card h3 {
              font-size: 22px;
              margin: 0 0 16px 0;
            }

            .detail-card p {
              margin: 0;
              color: #c6d7e6;
              line-height: 1.6;
            }

            @media only screen and (max-width: 600px) {
              .mobile-padding {
                padding: 44px 22px 40px 22px !important;
              }

              .hero-title {
                font-size: 32px !important;
              }

              .hero-subtitle {
                font-size: 16px !important;
              }

              .cta-button {
                display: block !important;
                width: calc(100% - 12px) !important;
                text-align: center !important;
                margin: 0 auto 16px auto !important;
              }

              .detail-card {
                padding: 26px 20px !important;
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
                  width="650"
                  className="container"
                  cellPadding="0"
                  cellSpacing="0"
                  style={{
                    backgroundColor: "#050505",
                    width: "100%",
                    maxWidth: "650px",
                  }}
                >
                  <tbody>
                    <tr>
                      <td className="mobile-padding" style={{ padding: "56px 40px 48px 40px" }}>
                        {/* Logo */}
                        <div style={{ marginBottom: "30px", textAlign: "center" }}>
                          <img
                            src={images.logo}
                            alt="Savart Logo"
                            width={135}
                            height={42}
                            style={{
                              width: "135px",
                              height: "42px",
                              display: "block",
                              margin: "0 auto",
                            }}
                            loading="eager"
                          />
                        </div>

                        {/* Banner */}
                        <div style={{ marginBottom: "46px", textAlign: "center" }}>
                          <img
                            src={images.banner1DayToGo}
                            alt="1 Day to Go"
                            width={600}
                            height="auto"
                            style={{
                              width: "100%",
                              maxWidth: "600px",
                              height: "auto",
                              display: "block",
                              margin: "0 auto",
                              imageRendering: "crisp-edges",
                            }}
                            loading="eager"
                          />
                        </div>

                        {/* Hero */}
                        <div
                          style={{
                            background:
                              "linear-gradient(135deg, rgba(118, 198, 255, 0.14) 0%, rgba(22, 58, 92, 0.18) 100%)",
                            border: "1px solid rgba(118, 198, 255, 0.22)",
                            borderRadius: "32px",
                            padding: "44px 38px",
                            textAlign: "center",
                            marginBottom: "52px",
                          }}
                        >
                          <p
                            style={{
                              margin: "0 0 18px 0",
                              color: "#b0c4de",
                              fontSize: "17px",
                              letterSpacing: "0.3px",
                            }}
                          >
                            Hi {recipientName},
                          </p>
                          <h1
                            className="hero-title"
                            style={{
                              margin: "0 0 24px 0",
                              color: "#ffffff",
                              fontSize: "38px",
                              lineHeight: "1.25",
                              fontWeight: 700,
                            }}
                          >
                            Last chance to secure your Gen4 launch rewards
                          </h1>
                          <p
                            className="hero-subtitle"
                            style={{
                              margin: "0 0 34px 0",
                              color: "#d3e5f4",
                              fontSize: "18px",
                              lineHeight: "1.6",
                            }}
                          >
                            Tomorrow we roll out Savart Gen4. Join the waitlist,
                            spin the rewards wheel and lock in Savart Coins before
                            the launch window closes.
                          </p>
                          <table
                            role="presentation"
                            align="center"
                            cellPadding="0"
                            cellSpacing="0"
                            style={{ margin: "0 auto 18px auto" }}
                          >
                            <tbody>
                              <tr>
                                <td
                                  align="center"
                                  style={{
                                    borderRadius: "999px",
                                    background:
                                      "linear-gradient(135deg, #76c6ff 0%, #64b5f6 100%)",
                                  }}
                                >
                                  <a
                                    href={waitlistUrl}
                                    style={{
                                      display: "block",
                                      padding: "18px 46px",
                                      fontSize: "16px",
                                      fontWeight: 600,
                                      color: "#050505",
                                      textDecoration: "none",
                                      letterSpacing: "0.5px",
                                      borderRadius: "999px",
                                    }}
                                  >
                                    Sign up now
                                  </a>
                                </td>
                              </tr>
                            </tbody>
                          </table>
                          <table
                            role="presentation"
                            align="center"
                            cellPadding="0"
                            cellSpacing="0"
                          >
                            <tbody>
                              <tr>
                                <td
                                  align="center"
                                  style={{
                                    borderRadius: "999px",
                                  }}
                                >
                                  <a
                                    href={spinwheelUrl}
                                    style={{
                                      display: "block",
                                      padding: "18px 46px",
                                      fontSize: "16px",
                                      fontWeight: 600,
                                      color: "#76c6ff",
                                      textDecoration: "none",
                                      letterSpacing: "0.5px",
                                      borderRadius: "999px",
                                      border: "1px solid rgba(118, 198, 255, 0.35)",
                                      backgroundColor: "transparent",
                                    }}
                                  >
                                    Spin the wheel
                                  </a>
                                </td>
                              </tr>
                            </tbody>
                          </table>
                        </div>

                        {/* Details */}
                        <div className="detail-card">
                          <h3
                            style={{
                              color: "#ffffff",
                              fontSize: "22px",
                              margin: "0 0 16px 0",
                            }}
                          >
                            What happens now?
                          </h3>
                          <p>
                            <strong>1. Sign up to the waitlist:</strong>{" "}
                            secure priority access to Gen4 and unlock your rewards wallet.
                          </p>
                          <p style={{ marginTop: "14px" }}>
                            <strong>2. Spin the rewards wheel:</strong>{" "}
                            activate Savart Coins and stand a chance to win monetary rewards
                            ahead of launch day.
                          </p>
                          <p style={{ marginTop: "14px" }}>
                            <strong>3. Be launch-ready:</strong>{" "}
                            we’ll notify you the moment Gen4 is live so you can log in first.
                          </p>
                        </div>

                        <div
                          className="detail-card"
                          style={{
                            textAlign: "center",
                            padding: "30px 28px",
                            marginBottom: "40px",
                          }}
                        >
                          <p
                            style={{
                              color: "#b0c4de",
                              fontSize: "16px",
                              margin: "0 0 22px 0",
                              lineHeight: "1.6",
                            }}
                          >
                            This is your final opportunity to guarantee priority access and
                            confirm your Savart Coin rewards before the doors open.
                          </p>
                          <table
                            role="presentation"
                            align="center"
                            cellPadding="0"
                            cellSpacing="0"
                            style={{ margin: "0 auto 14px auto" }}
                          >
                            <tbody>
                              <tr>
                                <td
                                  align="center"
                                  style={{
                                    borderRadius: "999px",
                                    background:
                                      "linear-gradient(135deg, #76c6ff 0%, #64b5f6 100%)",
                                  }}
                                >
                                  <a
                                    href={waitlistUrl}
                                    style={{
                                      display: "block",
                                      padding: "18px 46px",
                                      fontSize: "16px",
                                      fontWeight: 600,
                                      color: "#050505",
                                      textDecoration: "none",
                                      letterSpacing: "0.5px",
                                      borderRadius: "999px",
                                    }}
                                  >
                                    Secure launch access
                                  </a>
                                </td>
                              </tr>
                            </tbody>
                          </table>
                          <table
                            role="presentation"
                            align="center"
                            cellPadding="0"
                            cellSpacing="0"
                          >
                            <tbody>
                              <tr>
                                <td
                                  align="center"
                                  style={{
                                    borderRadius: "999px",
                                  }}
                                >
                                  <a
                                    href={spinwheelUrl}
                                    style={{
                                      display: "block",
                                      padding: "18px 46px",
                                      fontSize: "16px",
                                      fontWeight: 600,
                                      color: "#76c6ff",
                                      textDecoration: "none",
                                      letterSpacing: "0.5px",
                                      borderRadius: "999px",
                                      border: "1px solid rgba(118, 198, 255, 0.35)",
                                      backgroundColor: "transparent",
                                    }}
                                  >
                                    Spin after signup
                                  </a>
                                </td>
                              </tr>
                            </tbody>
                          </table>
                        </div>

                        {/* Footer */}
                        <div style={{ textAlign: "center" }}>
                          <p
                            style={{
                              color: "#7f92a7",
                              fontSize: "15px",
                              lineHeight: "1.6",
                              margin: "0 0 10px 0",
                            }}
                          >
                            See you at launch,
                          </p>
                          <p
                            style={{
                              color: "#bfd9ff",
                              fontSize: "16px",
                              fontWeight: 600,
                              margin: "0 0 28px 0",
                            }}
                          >
                            Team Savart
                          </p>
                        </div>

                        <table
                          role="presentation"
                          width="100%"
                          cellPadding="0"
                          cellSpacing="0"
                          style={{ marginTop: "24px" }}
                        >
                          <tbody>
                            <tr>
                              <td
                                style={{
                                  borderTop: "1px solid rgba(118, 198, 255, 0.15)",
                                  paddingTop: "24px",
                                  textAlign: "center",
                                }}
                              >
                                <p
                                  style={{
                                    color: "#5f6f82",
                                    fontSize: "13px",
                                    lineHeight: "1.6",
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

export default OneDayToGoEmail;

