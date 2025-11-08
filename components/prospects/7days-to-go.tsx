/* eslint-disable @next/next/no-img-element */
import React from "react";
import { getAllImageUrls } from "@/lib/email-images";

// Premium 7 Days to Go Email for Savart Gen4
// Super Premium Design with Premium Cards, Gradients, and UI/UX Laws Applied

type ImageUrls = ReturnType<typeof getAllImageUrls>;

interface SevenDaysToGoEmailProps {
  recipientName?: string;
  waitlistUrl?: string;
  imageUrls?: ImageUrls;
}

const SevenDaysToGoEmail = ({
  recipientName = "Valued Supporter",
  waitlistUrl = "https://savart.com/waitlist",
  imageUrls,
}: SevenDaysToGoEmailProps = {}) => {
  // Use provided URLs or get from environment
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
          Earn Savart Coins — invite friends, multiply your rewards - Savart
        </title>
        <style>
          {`
            /* Outlook-specific fixes */
            .ExternalClass { width: 100%; }
            .ExternalClass, .ExternalClass p, .ExternalClass span, .ExternalClass font, .ExternalClass td, .ExternalClass div {
              line-height: 100%;
            }
            table { mso-table-lspace: 0pt; mso-table-rspace: 0pt; }
            #outlook a { padding: 0; }
            body { margin: 0; padding: 0; -webkit-text-size-adjust: 100%; -ms-text-size-adjust: 100%; }
            img { -ms-interpolation-mode: bicubic; border: 0; outline: none; text-decoration: none; }
            table { border-collapse: collapse; mso-table-lspace: 0pt; mso-table-rspace: 0pt; }
            
            /* Extra small devices - up to 480px */
            @media only screen and (max-width: 480px) {
              table[width="650"] {
                width: 100% !important;
                max-width: 100% !important;
                margin: 0 !important;
              }
              
              table[width="650"] > tbody > tr > td {
                padding-left: 12px !important;
                padding-right: 12px !important;
                padding-top: 24px !important;
                padding-bottom: 24px !important;
              }
              
              .mobile-padding { 
                padding: 24px 12px !important;
              }
              
              .hero-title { 
                font-size: 24px !important; 
                line-height: 1.3 !important;
                margin-bottom: 12px !important;
              }
              
              h2[style*="fontSize: \"36px\""] { 
                font-size: 22px !important; 
                margin-bottom: 20px !important;
              }
              
              h2[style*="fontSize: \"32px\""] {
                font-size: 22px !important;
                margin-bottom: 16px !important;
              }
              
              p[style*="fontSize: \"18px\""], p[style*="fontSize: \"17px\""] { 
                font-size: 15px !important; 
                line-height: 1.5 !important;
              }
              
              p[style*="fontSize: \"16px\""] { 
                font-size: 14px !important; 
                line-height: 1.5 !important;
              }
              
              .mobile-button {
                display: block !important;
                width: calc(100% - 24px) !important;
                max-width: 100% !important;
                padding: 16px 20px !important;
                margin: 20px auto !important;
                text-align: center !important;
                box-sizing: border-box !important;
                font-size: 13px !important;
              }
              
              .banner-image-container img {
                width: calc(100% - 24px) !important;
                max-width: 100% !important;
                height: auto !important;
                margin: 0 auto !important;
                display: block !important;
              }
              
              .step-icon-cell {
                width: 48px !important;
                padding-right: 16px !important;
              }
              
              .step-icon-cell img {
                width: 36px !important;
                height: 36px !important;
                max-width: 36px !important;
                max-height: 36px !important;
              }
              
              div[style*="padding: \"28px 24px\""] {
                padding: 20px 16px !important;
              }
              
              td[style*="fontSize: \"17px\""] {
                font-size: 15px !important;
                line-height: 1.5 !important;
              }
            }
            
            /* Small devices - 481px to 600px */
            @media only screen and (min-width: 481px) and (max-width: 600px) {
              table[width="650"] {
                width: 100% !important;
                max-width: 100% !important;
                margin: 0 !important;
              }
              
              table[width="650"] > tbody > tr > td {
                padding-left: 16px !important;
                padding-right: 16px !important;
                padding-top: 32px !important;
                padding-bottom: 32px !important;
              }
              
              .mobile-padding { 
                padding: 32px 16px !important;
              }
              
              .hero-title { 
                font-size: 28px !important; 
                line-height: 1.3 !important;
                margin-bottom: 16px !important;
              }
              
              h2[style*="fontSize: \"36px\""] { 
                font-size: 26px !important; 
                margin-bottom: 24px !important;
              }
              
              h2[style*="fontSize: \"32px\""] {
                font-size: 26px !important;
                margin-bottom: 18px !important;
              }
              
              p[style*="fontSize: \"18px\""], p[style*="fontSize: \"17px\""] { 
                font-size: 16px !important; 
                line-height: 1.5 !important;
              }
              
              p[style*="fontSize: \"16px\""] { 
                font-size: 15px !important; 
                line-height: 1.5 !important;
              }
              
              .mobile-button {
                display: block !important;
                width: calc(100% - 32px) !important;
                max-width: 360px !important;
                padding: 18px 32px !important;
                margin: 20px auto !important;
                text-align: center !important;
                box-sizing: border-box !important;
                font-size: 14px !important;
              }
              
              .banner-image-container img {
                width: calc(100% - 32px) !important;
                max-width: 520px !important;
                height: auto !important;
                margin: 0 auto !important;
                display: block !important;
              }
              
              .step-icon-cell {
                width: 52px !important;
                padding-right: 18px !important;
              }
              
              .step-icon-cell img {
                width: 38px !important;
                height: 38px !important;
                max-width: 38px !important;
                max-height: 38px !important;
              }
              
              div[style*="padding: \"28px 24px\""] {
                padding: 24px 20px !important;
              }
            }
            
            /* Medium devices - 601px to 800px */
            @media only screen and (min-width: 601px) and (max-width: 800px) {
              table[width="650"] {
                width: 100% !important;
                max-width: 600px !important;
                margin: 0 auto !important;
              }
              
              table[width="650"] > tbody > tr > td {
                padding-left: 24px !important;
                padding-right: 24px !important;
                padding-top: 40px !important;
                padding-bottom: 40px !important;
              }
              
              .mobile-padding { 
                padding: 40px 24px !important;
              }
              
              .banner-image-container img {
                width: 100% !important;
                max-width: 580px !important;
                height: auto !important;
                margin: 0 auto !important;
                display: block !important;
              }
              
              .step-icon-cell {
                width: 54px !important;
                padding-right: 20px !important;
              }
              
              div[style*="padding: \"28px 24px\""] {
                padding: 26px 22px !important;
              }
            }
            
            /* Desktop optimization - above 800px */
            @media only screen and (min-width: 801px) {
              table[width="650"] {
                max-width: 650px !important;
                width: 650px !important;
              }
              
              .mobile-padding {
                padding: 50px 40px !important;
              }
              
              .banner-image-container img {
                width: 600px !important;
                max-width: 600px !important;
                height: auto !important;
                margin: 0 auto !important;
                display: block !important;
              }
              
              .step-icon-cell {
                width: 56px !important;
                padding-right: 20px !important;
              }
              
              .step-icon-cell img {
                width: 40px !important;
                height: 40px !important;
                max-width: 40px !important;
                max-height: 40px !important;
              }
            }
            
            /* Large desktop - above 1200px */
            @media only screen and (min-width: 1201px) {
              table[width="650"] {
                max-width: 650px !important;
                width: 650px !important;
              }
            }
          `}
        </style>
      </head>
      <body
        style={{
          margin: 0,
          padding: 0,
          fontFamily:
            '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
          backgroundColor: "#000000",
          lineHeight: "1.6",
          WebkitFontSmoothing: "antialiased",
          MozOsxFontSmoothing: "grayscale",
        }}
      >
        {/* Email Container - Pure Black */}
        <table
          role="presentation"
          cellSpacing="0"
          cellPadding="0"
          border={0}
          style={{
            width: "100%",
            backgroundColor: "#000000",
            padding: "0",
          }}
        >
          <tr>
            <td align="center" style={{ padding: "0" }}>
              {/* Main Content Table */}
              <table
                role="presentation"
                cellSpacing="0"
                cellPadding="0"
                border={0}
                width={650}
                align="center"
                style={{
                  backgroundColor: "#000000",
                  margin: "0 auto",
                  maxWidth: "650px",
                }}
              >
                {/* Header Section with Banner */}
                <tr>
                  <td
                    style={{
                      padding: "60px 40px 40px 40px",
                      width: "100%",
                    }}
                    className="mobile-padding"
                  >
                    {/* Logo */}
                    <div
                      style={{
                        marginBottom: "30px",
                        textAlign: "center",
                      }}
                    >
                      <img
                        src={images.logo}
                        alt="Savart Logo"
                        width={135}
                        height={42}
                        loading="eager"
                        style={{
                          width: "135px",
                          height: "42px",
                          maxWidth: "135px",
                          maxHeight: "42px",
                          display: "block",
                          margin: "0 auto",
                        }}
                      />
                    </div>

                    {/* Banner Image */}
                    <div
                      className="banner-image-container"
                      style={{
                        marginBottom: "40px",
                        textAlign: "center",
                      }}
                    >
                      <img
                        src={images.banner7DaysToGo}
                        alt="7 Days to Go"
                        width={600}
                        height="auto"
                        loading="eager"
                        style={{
                          width: "600px",
                          maxWidth: "100%",
                          height: "auto",
                          display: "block",
                          margin: "0 auto",
                          imageRendering: "crisp-edges",
                        }}
                      />
                    </div>

                    {/* Premium Hero Section */}
                    <div
                      className="hero-section"
                      style={{
                        background:
                          "linear-gradient(135deg, rgba(118, 198, 255, 0.08) 0%, rgba(118, 198, 255, 0.02) 100%)",
                        borderRadius: "32px",
                        border: "1px solid rgba(118, 198, 255, 0.15)",
                        padding: "40px 40px",
                        marginBottom: "50px",
                        width: "100%",
                        boxSizing: "border-box",
                        textAlign: "center",
                      }}
                    >
                      {/* Greeting */}
                      <p
                        className="mobile-text"
                        style={{
                          fontSize: "18px",
                          color: "#b0c4de",
                          margin: "0 0 20px 0",
                          lineHeight: "1.6",
                          textAlign: "center",
                        }}
                      >
                        Hi {recipientName},
                      </p>

                      {/* Main Headline */}
                      <h2
                        style={{
                          fontSize: "32px",
                          fontWeight: "700",
                          color: "#ffffff",
                          margin: "0 0 20px 0",
                          lineHeight: "1.2",
                          letterSpacing: "-0.5px",
                          textAlign: "center",
                        }}
                        className="mobile-title"
                      >
                        Want more value from{" "}
                        <span
                          style={{
                            background:
                              "linear-gradient(135deg, #76c6ff 0%, #64b5f6 100%)",
                            WebkitBackgroundClip: "text",
                            WebkitTextFillColor: "transparent",
                            backgroundClip: "text",
                          }}
                        >
                          day one?
                        </span>
                      </h2>

                      {/* Main Message */}
                      <p
                        className="mobile-text"
                        style={{
                          fontSize: "17px",
                          color: "#b0c4de",
                          margin: "0",
                          lineHeight: "1.7",
                          textAlign: "center",
                          maxWidth: "520px",
                          marginLeft: "auto",
                          marginRight: "auto",
                        }}
                      >
                        Invite friends to the waitlist — when they sign up you
                        earn{" "}
                        <span
                          style={{
                            color: "#76c6ff",
                            fontWeight: "600",
                          }}
                        >
                          Savart Coins
                        </span>
                        . Stack them to redeem subscription discounts, fee
                        credits, or to bump your priority access.
                      </p>
                    </div>

                    {/* How it works Section */}
                    <h2
                      style={{
                        fontSize: "36px",
                        fontWeight: "700",
                        color: "#ffffff",
                        margin: "0 0 50px 0",
                        textAlign: "center",
                        lineHeight: "1.2",
                        letterSpacing: "-0.5px",
                      }}
                      className="mobile-title"
                    >
                      How it works:
                    </h2>

                    {/* Steps List - Premium Card Design */}
                    <table
                      role="presentation"
                      cellSpacing="0"
                      cellPadding="0"
                      border={0}
                      width="100%"
                      align="center"
                      style={{
                        margin: "0 auto 50px auto",
                        maxWidth: "580px",
                      }}
                    >
                      {/* Step 1 */}
                      <tr>
                        <td
                          style={{
                            padding: "0 0 20px 0",
                            verticalAlign: "top",
                          }}
                        >
                          <div
                            style={{
                              backgroundColor: "#0a0a0a",
                              borderRadius: "20px",
                              border: "1px solid rgba(118, 198, 255, 0.15)",
                              padding: "28px 24px",
                              width: "100%",
                              boxSizing: "border-box",
                            }}
                          >
                            <table
                              role="presentation"
                              cellSpacing="0"
                              cellPadding="0"
                              border={0}
                              width="100%"
                            >
                              <tr>
                                <td
                                  style={{
                                    width: "56px",
                                    verticalAlign: "middle",
                                    paddingRight: "20px",
                                    paddingTop: "0",
                                  }}
                                  className="step-icon-cell"
                                >
                                  <img
                                    src={images.coinIcon}
                                    alt="Step 1"
                                    width={40}
                                    height={40}
                                    style={{
                                      width: "40px",
                                      height: "40px",
                                      maxWidth: "40px",
                                      maxHeight: "40px",
                                      display: "block",
                                      margin: "0",
                                    }}
                                  />
                                </td>
                                <td
                                  style={{
                                    verticalAlign: "middle",
                                    color: "#ffffff",
                                    fontSize: "17px",
                                    lineHeight: "1.6",
                                    fontWeight: "500",
                                  }}
                                >
                                  Sign up for the waitlist
                                </td>
                              </tr>
                            </table>
                          </div>
                        </td>
                      </tr>

                      {/* Step 2 */}
                      <tr>
                        <td
                          style={{
                            padding: "0 0 20px 0",
                            verticalAlign: "top",
                          }}
                        >
                          <div
                            style={{
                              backgroundColor: "#0a0a0a",
                              borderRadius: "20px",
                              border: "1px solid rgba(118, 198, 255, 0.15)",
                              padding: "28px 24px",
                              width: "100%",
                              boxSizing: "border-box",
                            }}
                          >
                            <table
                              role="presentation"
                              cellSpacing="0"
                              cellPadding="0"
                              border={0}
                              width="100%"
                            >
                              <tr>
                                <td
                                  style={{
                                    width: "56px",
                                    verticalAlign: "middle",
                                    paddingRight: "20px",
                                    paddingTop: "0",
                                  }}
                                  className="step-icon-cell"
                                >
                                  <img
                                    src={images.coinIcon}
                                    alt="Step 2"
                                    width={40}
                                    height={40}
                                    style={{
                                      width: "40px",
                                      height: "40px",
                                      maxWidth: "40px",
                                      maxHeight: "40px",
                                      display: "block",
                                      margin: "0",
                                    }}
                                  />
                                </td>
                                <td
                                  style={{
                                    verticalAlign: "middle",
                                    color: "#ffffff",
                                    fontSize: "17px",
                                    lineHeight: "1.6",
                                    fontWeight: "500",
                                  }}
                                >
                                  Get your unique referral link in the
                                  confirmation email
                                </td>
                              </tr>
                            </table>
                          </div>
                        </td>
                      </tr>

                      {/* Step 3 */}
                      <tr>
                        <td
                          style={{
                            padding: "0 0 20px 0",
                            verticalAlign: "top",
                          }}
                        >
                          <div
                            style={{
                              backgroundColor: "#0a0a0a",
                              borderRadius: "20px",
                              border: "1px solid rgba(118, 198, 255, 0.15)",
                              padding: "28px 24px",
                              width: "100%",
                              boxSizing: "border-box",
                            }}
                          >
                            <table
                              role="presentation"
                              cellSpacing="0"
                              cellPadding="0"
                              border={0}
                              width="100%"
                            >
                              <tr>
                                <td
                                  style={{
                                    width: "56px",
                                    verticalAlign: "middle",
                                    paddingRight: "20px",
                                    paddingTop: "0",
                                  }}
                                  className="step-icon-cell"
                                >
                                  <img
                                    src={images.coinIcon}
                                    alt="Step 3"
                                    width={40}
                                    height={40}
                                    style={{
                                      width: "40px",
                                      height: "40px",
                                      maxWidth: "40px",
                                      maxHeight: "40px",
                                      display: "block",
                                      margin: "0",
                                    }}
                                  />
                                </td>
                                <td
                                  style={{
                                    verticalAlign: "middle",
                                    color: "#ffffff",
                                    fontSize: "17px",
                                    lineHeight: "1.6",
                                    fontWeight: "500",
                                  }}
                                >
                                  Each referred signup earns{" "}
                                  <span
                                    style={{
                                      color: "#76c6ff",
                                      fontWeight: "600",
                                    }}
                                  >
                                    Savart Coins
                                  </span>{" "}
                                  instantly
                                </td>
                              </tr>
                            </table>
                          </div>
                        </td>
                      </tr>

                      {/* Step 4 */}
                      <tr>
                        <td
                          style={{
                            padding: "0 0 20px 0",
                            verticalAlign: "top",
                          }}
                        >
                          <div
                            style={{
                              backgroundColor: "#0a0a0a",
                              borderRadius: "20px",
                              border: "1px solid rgba(118, 198, 255, 0.15)",
                              padding: "28px 24px",
                              width: "100%",
                              boxSizing: "border-box",
                            }}
                          >
                            <table
                              role="presentation"
                              cellSpacing="0"
                              cellPadding="0"
                              border={0}
                              width="100%"
                            >
                              <tr>
                                <td
                                  style={{
                                    width: "56px",
                                    verticalAlign: "middle",
                                    paddingRight: "20px",
                                    paddingTop: "0",
                                  }}
                                  className="step-icon-cell"
                                >
                                  <img
                                    src={images.coinIcon}
                                    alt="Step 4"
                                    width={40}
                                    height={40}
                                    style={{
                                      width: "40px",
                                      height: "40px",
                                      maxWidth: "40px",
                                      maxHeight: "40px",
                                      display: "block",
                                      margin: "0",
                                    }}
                                  />
                                </td>
                                <td
                                  style={{
                                    verticalAlign: "middle",
                                    color: "#ffffff",
                                    fontSize: "17px",
                                    lineHeight: "1.6",
                                    fontWeight: "500",
                                  }}
                                >
                                  Play the{" "}
                                  <span
                                    style={{
                                      color: "#76c6ff",
                                      fontWeight: "600",
                                    }}
                                  >
                                    Spinwheel
                                  </span>{" "}
                                  after signup for instant launch-day rewards
                                </td>
                              </tr>
                            </table>
                          </div>
                        </td>
                      </tr>
                    </table>

                    {/* Premium CTA Section */}
                    <div
                      style={{
                        marginTop: "50px",
                        textAlign: "center",
                      }}
                    >
                      <p
                        className="mobile-text"
                        style={{
                          fontSize: "16px",
                          color: "#b0c4de",
                          margin: "0 0 30px 0",
                          lineHeight: "1.6",
                          textAlign: "center",
                          maxWidth: "500px",
                          marginLeft: "auto",
                          marginRight: "auto",
                        }}
                      >
                        Ready to start earning? Join the waitlist and get your
                        referral link:
                      </p>

                      {/* Primary CTA - Waitlist */}
                      <table
                        role="presentation"
                        cellSpacing="0"
                        cellPadding="0"
                        border={0}
                        style={{ width: "100%" }}
                        align="center"
                      >
                        <tr>
                          <td align="center" style={{ textAlign: "center" }}>
                            <a
                              href={waitlistUrl}
                              className="mobile-button"
                              style={{
                                display: "inline-block",
                                padding: "20px 48px",
                                background:
                                  "linear-gradient(135deg, #76c6ff 0%, #64b5f6 100%)",
                                color: "#000000",
                                textDecoration: "none",
                                borderRadius: "50px",
                                fontWeight: "700",
                                fontSize: "16px",
                                letterSpacing: "0.5px",
                                textTransform: "uppercase",
                                boxShadow:
                                  "0 8px 24px rgba(118, 198, 255, 0.3)",
                                border: "none",
                              }}
                            >
                              Join Waitlist & Get Referral Link 🎁
                            </a>
                          </td>
                        </tr>
                      </table>
                    </div>

                    {/* Closing */}
                    <p
                      className="mobile-text"
                      style={{
                        fontSize: "16px",
                        color: "#8fa4c1",
                        margin: "50px 0 0 0",
                        lineHeight: "1.6",
                        textAlign: "center",
                        maxWidth: "550px",
                        marginLeft: "auto",
                        marginRight: "auto",
                      }}
                    >
                      Warmly,
                      <br />
                      <span
                        style={{
                          color: "#76c6ff",
                          fontWeight: "600",
                          fontSize: "18px",
                        }}
                      >
                        Team Savart
                      </span>
                    </p>
                  </td>
                </tr>

                {/* Footer Section */}
                <tr>
                  <td
                    style={{
                      padding: "60px 40px",
                      textAlign: "center",
                      backgroundColor: "#0a0e27",
                      borderTop: "1px solid rgba(118, 198, 255, 0.1)",
                    }}
                    className="mobile-padding"
                  >
                    {/* Logo */}
                    <div style={{ marginBottom: "30px" }}>
                      <img
                        src={images.logo}
                        alt="Savart Logo"
                        width={135}
                        height={42}
                        loading="lazy"
                        style={{
                          width: "135px",
                          height: "42px",
                          maxWidth: "135px",
                          maxHeight: "42px",
                          display: "block",
                          margin: "0 auto",
                        }}
                      />
                    </div>

                    {/* Footer Text */}
                    <p
                      style={{
                        fontSize: "14px",
                        color: "#8fa4c1",
                        margin: "0 0 20px 0",
                        lineHeight: "1.6",
                        maxWidth: "500px",
                        marginLeft: "auto",
                        marginRight: "auto",
                      }}
                    >
                      You&apos;re receiving this email because you&apos;re a
                      valued member of the Savart community.
                    </p>

                    {/* Footer Links */}
                    <p
                      style={{
                        fontSize: "12px",
                        color: "#64b5f6",
                        margin: "20px 0 0 0",
                        lineHeight: "1.6",
                      }}
                    >
                      <a
                        href="#"
                        style={{
                          color: "#64b5f6",
                          textDecoration: "none",
                          margin: "0 10px",
                        }}
                      >
                        Unsubscribe
                      </a>
                      <span style={{ color: "#8fa4c1" }}> | </span>
                      <a
                        href="#"
                        style={{
                          color: "#64b5f6",
                          textDecoration: "none",
                          margin: "0 10px",
                        }}
                      >
                        Privacy Policy
                      </a>
                      <span style={{ color: "#8fa4c1" }}> | </span>
                      <a
                        href="#"
                        style={{
                          color: "#64b5f6",
                          textDecoration: "none",
                          margin: "0 10px",
                        }}
                      >
                        Contact Us
                      </a>
                    </p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
        </table>
      </body>
    </html>
  );
};

export default SevenDaysToGoEmail;
