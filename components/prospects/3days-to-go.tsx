/* eslint-disable @next/next/no-img-element */
import React from "react";
import { getAllImageUrls } from "@/lib/email-images";

// Premium 5 Days to Go Email for Savart Gen4
// Super Premium Design with Premium Cards, Gradients, and UI/UX Laws Applied

type ImageUrls = ReturnType<typeof getAllImageUrls>;

interface FiveDaysToGoEmailProps {
  recipientName?: string;
  waitlistUrl?: string;
  imageUrls?: ImageUrls;
}

const FiveDaysToGoEmail = ({
  recipientName = "Valued Supporter",
  waitlistUrl = "https://savart.com/waitlist",
  imageUrls,
}: FiveDaysToGoEmailProps = {}) => {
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
          Discover your Investment Persona — what type of investor are you? -
          Savart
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
            
            /* 5-column grid responsive styles */
            /* Default: Hide mobile rows, show desktop layout */
            .elements-mobile-only {
              display: none !important;
              align-items: center !important;
              text-align: center !important;
              justify-content: center !important;
            }
            
            .elements-desktop-only {
              display: table-cell !important;
            }
            
            /* Mobile: 2-2-1 layout (2 items in row 1, 2 items in row 2, 1 item in row 3) */
            @media only screen and (max-width: 600px) {
              /* Center the wrapper div */
              div[style*="textAlign: \"center\""] {
                text-align: center !important;
                width: 100% !important;
                max-width: 100% !important;
                margin: 0 auto 50px auto !important;
              }
              
              table.elements-grid {
                width: 100% !important;
                max-width: 100% !important;
                margin: 0 auto !important;
                table-layout: fixed !important;
              }
              
              /* Hide desktop-only items (items 3, 4, 5 in first row) */
              .elements-desktop-only {
                display: none !important;
              }
              
              /* Show mobile-only rows */
              .elements-mobile-only {
                display: table-row !important;
              }
              
              tr.elements-mobile-only {
                display: table-row !important;
              }
              
              /* First row: 2 columns (Fire, Water) - centered */
              .elements-row-1 {
                display: table-row !important;
                width: 100% !important;
                text-align: center !important;
              }
              
              .elements-row-1 td.elements-grid-item:not(.elements-desktop-only) {
                width: 50% !important;
                max-width: 50% !important;
                padding: 0 8px 20px 8px !important;
                text-align: center !important;
                vertical-align: top !important;
                display: table-cell !important;
              }
              
              /* Second row: 2 columns (Air, Space) - centered */
              .elements-row-2 {
                display: table-row !important;
                width: 100% !important;
                text-align: center !important;
              }
              
              .elements-row-2 td.elements-grid-item {
                width: 50% !important;
                max-width: 50% !important;
                padding: 0 8px 20px 8px !important;
                text-align: center !important;
                vertical-align: top !important;
                display: table-cell !important;
              }
              
              /* Third row: 1 column (Earth) - centered */
              .elements-row-3 {
                display: table-row !important;
                width: 100% !important;
                text-align: center !important;
              }
              
              .elements-row-3 td.elements-grid-item {
                width: 100% !important;
                max-width: 100% !important;
                padding: 0 0 0 0 !important;
                text-align: center !important;
                vertical-align: top !important;
                display: table-cell !important;
              }
              
              /* Ensure cards are centered within cells */
              .elements-grid-item {
                text-align: center !important;
              }
              
              .elements-grid-item div {
                margin-left: auto !important;
                margin-right: auto !important;
                text-align: center !important;
              }
              
              div[style*="padding: \"20px 12px\""] {
                padding: 16px 10px !important;
                max-width: 100% !important;
                margin: 0 auto !important;
              }
              
              img[width="80"] {
                width: 60px !important;
                height: 60px !important;
                max-width: 60px !important;
                max-height: 60px !important;
              }
              
              /* Investment Personas section spacing on mobile */
              div[style*="margin: \"60px auto 50px auto\""] {
                margin: 40px auto 40px auto !important;
              }
            }
            
            @media only screen and (min-width: 601px) and (max-width: 800px) {
              /* Investment Personas section spacing on tablet */
              div[style*="margin: \"60px auto 50px auto\""] {
                margin: 50px auto 45px auto !important;
              }
            }
            
            /* Desktop: 5-column layout (all in one row) */
            @media only screen and (min-width: 601px) {
              /* Show desktop-only items */
              .elements-desktop-only {
                display: table-cell !important;
              }
              
              /* Hide mobile-only row */
              .elements-mobile-only {
                display: none !important;
              }
              
              /* All items in first row */
              .elements-row-1 td.elements-grid-item {
                width: 20% !important;
                max-width: 20% !important;
                display: table-cell !important;
              }
            }
            
            @media only screen and (min-width: 601px) and (max-width: 800px) {
              td.elements-grid-item,
              td[width="20%"] {
                width: 20% !important;
                padding: 0 3px !important;
              }
              
              div[style*="padding: \"20px 12px\""] {
                padding: 18px 8px !important;
              }
              
              img[width="80"] {
                width: 70px !important;
                height: 70px !important;
                max-width: 70px !important;
                max-height: 70px !important;
              }
            }
            
            @media only screen and (min-width: 801px) {
              td.elements-grid-item,
              td[width="20%"] {
                width: 20% !important;
                padding: 0 4px !important;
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
          backgroundColor: "#060606",
          lineHeight: "1.6",
          WebkitFontSmoothing: "antialiased",
          MozOsxFontSmoothing: "grayscale",
        }}
      >
        {/* Email Container */}
        <table
          role="presentation"
          cellSpacing="0"
          cellPadding="0"
          border={0}
          style={{
            width: "100%",
            backgroundColor: "#060606",
            padding: "0",
          }}
        >
          <tr>
            <td style={{ padding: "0", textAlign: "center" }}>
              {/* Main Content Table */}
              <table
                role="presentation"
                cellSpacing="0"
                cellPadding="0"
                border={0}
                width={650}
                style={{
                  backgroundColor: "#060606",
                  margin: "0 auto",
                  maxWidth: "650px",
                  display: "inline-block",
                }}
              >
                {/* Header Section with Banner */}
                <tr>
                  <td
                    style={{
                      padding: "60px 40px 40px 40px",
                      width: "100%",
                      backgroundColor: "#060606",
                    }}
                    className="mobile-padding"
                  >
                    {/* Logo */}
                    <div style={{ marginBottom: "40px", textAlign: "center" }}>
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
                      style={{ marginBottom: "50px" }}
                    >
                      <img
                        src="https://i.ibb.co/tFcTzss/5-Days-to-Go-Communication-Image.jpg"
                        alt="5 Days to Go"
                        width={600}
                        height="auto"
                        loading="eager"
                        style={{
                          width: "100%",
                          maxWidth: "600px",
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
                        Are you a{" "}
                        <span
                          style={{
                            background:
                              "linear-gradient(135deg, #76c6ff 0%, #64b5f6 100%)",
                            WebkitBackgroundClip: "text",
                            WebkitTextFillColor: "transparent",
                            backgroundClip: "text",
                          }}
                        >
                          Planner, Visionary, or Safeguard?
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
                        Savart Gen4 introduces{" "}
                        <span
                          style={{
                            color: "#76c6ff",
                            fontWeight: "600",
                          }}
                        >
                          Investment Personas
                        </span>{" "}
                        — bite-sized profiles that help tailor advice, alerts
                        and product recommendations to how you think about
                        money. Knowing your persona makes investing simpler and
                        more consistent.
                      </p>
                    </div>

                    {/* Elements Grid Section */}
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
                      Discover your persona:
                    </h2>

                    {/* 5-Column Elements Grid - Wrapped for centering */}
                    <div
                      style={{
                        textAlign: "center",
                        margin: "0 auto 50px auto",
                        width: "100%",
                        maxWidth: "580px",
                        boxSizing: "border-box",
                      }}
                    >
                      <table
                        role="presentation"
                        cellSpacing="0"
                        cellPadding="0"
                        border={0}
                        className="elements-grid"
                        style={{
                          margin: "0 auto",
                          maxWidth: "580px",
                          width: "100%",
                          tableLayout: "auto",
                        }}
                      >
                        {/* Row 1: Fire and Water (visible on all) */}
                        <tr
                          className="elements-row-1"
                          style={{ textAlign: "center" }}
                        >
                          {/* Fire */}
                          <td
                            width="20%"
                            className="elements-grid-item"
                            valign="top"
                            style={{
                              padding: "0 4px",
                              verticalAlign: "top",
                              textAlign: "center",
                              width: "20%",
                              display: "table-cell",
                            }}
                          >
                            <div
                              style={{
                                backgroundColor: "#0a0a0a",
                                borderRadius: "16px",
                                border: "1px solid rgba(118, 198, 255, 0.15)",
                                padding: "20px 12px",
                                width: "100%",
                                maxWidth: "100%",
                                boxSizing: "border-box",
                                margin: "0 auto",
                              }}
                            >
                              <img
                                src="https://i.ibb.co/b5krL3X8/fire.png"
                                alt="Fire"
                                width={80}
                                height={80}
                                style={{
                                  width: "80px",
                                  height: "80px",
                                  maxWidth: "80px",
                                  maxHeight: "80px",
                                  display: "block",
                                  margin: "0 auto 12px auto",
                                  borderRadius: "12px",
                                }}
                              />
                              <p
                                style={{
                                  fontSize: "13px",
                                  color: "#ffffff",
                                  margin: "0",
                                  lineHeight: "1.4",
                                  fontWeight: "600",
                                }}
                              >
                                Fire
                              </p>
                              <p
                                style={{
                                  fontSize: "11px",
                                  color: "#b0c4de",
                                  margin: "4px 0 0 0",
                                  lineHeight: "1.3",
                                }}
                              >
                                Passionate & bold
                              </p>
                            </div>
                          </td>

                          {/* Water */}
                          <td
                            width="20%"
                            className="elements-grid-item"
                            valign="top"
                            style={{
                              padding: "0 4px",
                              verticalAlign: "top",
                              textAlign: "center",
                              width: "20%",
                              display: "table-cell",
                            }}
                          >
                            <div
                              style={{
                                backgroundColor: "#0a0a0a",
                                borderRadius: "16px",
                                border: "1px solid rgba(118, 198, 255, 0.15)",
                                padding: "20px 12px",
                                width: "100%",
                                maxWidth: "100%",
                                boxSizing: "border-box",
                                margin: "0 auto",
                              }}
                            >
                              <img
                                src="https://i.ibb.co/KcjWL3Hf/water.png"
                                alt="Water"
                                width={80}
                                height={80}
                                style={{
                                  width: "80px",
                                  height: "80px",
                                  maxWidth: "80px",
                                  maxHeight: "80px",
                                  display: "block",
                                  margin: "0 auto 12px auto",
                                  borderRadius: "12px",
                                }}
                              />
                              <p
                                style={{
                                  fontSize: "13px",
                                  color: "#ffffff",
                                  margin: "0",
                                  lineHeight: "1.4",
                                  fontWeight: "600",
                                }}
                              >
                                Water
                              </p>
                              <p
                                style={{
                                  fontSize: "11px",
                                  color: "#b0c4de",
                                  margin: "4px 0 0 0",
                                  lineHeight: "1.3",
                                }}
                              >
                                Adaptable & fluid
                              </p>
                            </div>
                          </td>

                          {/* Air - Desktop only, hidden on mobile */}
                          <td
                            width="20%"
                            className="elements-grid-item elements-desktop-only"
                            valign="top"
                            style={{
                              padding: "0 4px",
                              verticalAlign: "top",
                              textAlign: "center",
                              width: "20%",
                            }}
                          >
                            <div
                              style={{
                                backgroundColor: "#0a0a0a",
                                borderRadius: "16px",
                                border: "1px solid rgba(118, 198, 255, 0.15)",
                                padding: "20px 12px",
                                width: "100%",
                                maxWidth: "100%",
                                boxSizing: "border-box",
                                margin: "0 auto",
                              }}
                            >
                              <img
                                src="https://i.ibb.co/TDt9kkwj/air.png"
                                alt="Air"
                                width={80}
                                height={80}
                                style={{
                                  width: "80px",
                                  height: "80px",
                                  maxWidth: "80px",
                                  maxHeight: "80px",
                                  display: "block",
                                  margin: "0 auto 12px auto",
                                  borderRadius: "12px",
                                }}
                              />
                              <p
                                style={{
                                  fontSize: "13px",
                                  color: "#ffffff",
                                  margin: "0",
                                  lineHeight: "1.4",
                                  fontWeight: "600",
                                }}
                              >
                                Air
                              </p>
                              <p
                                style={{
                                  fontSize: "11px",
                                  color: "#b0c4de",
                                  margin: "4px 0 0 0",
                                  lineHeight: "1.3",
                                }}
                              >
                                Free & visionary
                              </p>
                            </div>
                          </td>

                          {/* Space - Desktop only, hidden on mobile */}
                          <td
                            width="20%"
                            className="elements-grid-item elements-desktop-only"
                            valign="top"
                            style={{
                              padding: "0 4px",
                              verticalAlign: "top",
                              textAlign: "center",
                              width: "20%",
                            }}
                          >
                            <div
                              style={{
                                backgroundColor: "#0a0a0a",
                                borderRadius: "16px",
                                border: "1px solid rgba(118, 198, 255, 0.15)",
                                padding: "20px 12px",
                                width: "100%",
                                maxWidth: "100%",
                                boxSizing: "border-box",
                                margin: "0 auto",
                              }}
                            >
                              <img
                                src="https://i.ibb.co/Xxj47Vh5/space.png"
                                alt="Space"
                                width={80}
                                height={80}
                                style={{
                                  width: "80px",
                                  height: "80px",
                                  maxWidth: "80px",
                                  maxHeight: "80px",
                                  display: "block",
                                  margin: "0 auto 12px auto",
                                  borderRadius: "12px",
                                }}
                              />
                              <p
                                style={{
                                  fontSize: "13px",
                                  color: "#ffffff",
                                  margin: "0",
                                  lineHeight: "1.4",
                                  fontWeight: "600",
                                }}
                              >
                                Space
                              </p>
                              <p
                                style={{
                                  fontSize: "11px",
                                  color: "#b0c4de",
                                  margin: "4px 0 0 0",
                                  lineHeight: "1.3",
                                }}
                              >
                                Infinite & expansive
                              </p>
                            </div>
                          </td>

                          {/* Earth - Desktop only, hidden on mobile */}
                          <td
                            width="20%"
                            className="elements-grid-item elements-desktop-only"
                            valign="top"
                            style={{
                              padding: "0 4px",
                              verticalAlign: "top",
                              textAlign: "center",
                              width: "20%",
                            }}
                          >
                            <div
                              style={{
                                backgroundColor: "#0a0a0a",
                                borderRadius: "16px",
                                border: "1px solid rgba(118, 198, 255, 0.15)",
                                padding: "20px 12px",
                                width: "100%",
                                maxWidth: "200px",
                                boxSizing: "border-box",
                                margin: "0 auto",
                              }}
                            >
                              <img
                                src="https://i.ibb.co/3543VbnW/earth.png"
                                alt="Earth"
                                width={80}
                                height={80}
                                style={{
                                  width: "80px",
                                  height: "80px",
                                  maxWidth: "80px",
                                  maxHeight: "80px",
                                  display: "block",
                                  margin: "0 auto 12px auto",
                                  borderRadius: "12px",
                                }}
                              />
                              <p
                                style={{
                                  fontSize: "13px",
                                  color: "#ffffff",
                                  margin: "0",
                                  lineHeight: "1.4",
                                  fontWeight: "600",
                                }}
                              >
                                Earth
                              </p>
                              <p
                                style={{
                                  fontSize: "11px",
                                  color: "#b0c4de",
                                  margin: "4px 0 0 0",
                                  lineHeight: "1.3",
                                }}
                              >
                                Grounded & stable
                              </p>
                            </div>
                          </td>
                        </tr>

                        {/* Row 2: Air, Space (mobile only, 2-column layout) */}
                        <tr
                          className="elements-row-2 elements-mobile-only"
                          style={{ display: "none", textAlign: "center" }}
                        >
                          {/* Air */}
                          <td
                            width="50%"
                            className="elements-grid-item"
                            valign="top"
                            style={{
                              padding: "0 8px",
                              verticalAlign: "top",
                              textAlign: "center",
                              width: "50%",
                            }}
                          >
                            <div
                              style={{
                                backgroundColor: "#0a0a0a",
                                borderRadius: "16px",
                                border: "1px solid rgba(118, 198, 255, 0.15)",
                                padding: "20px 12px",
                                width: "100%",
                                maxWidth: "100%",
                                boxSizing: "border-box",
                                margin: "0 auto",
                              }}
                            >
                              <img
                                src="https://i.ibb.co/TDt9kkwj/air.png"
                                alt="Air"
                                width={80}
                                height={80}
                                style={{
                                  width: "80px",
                                  height: "80px",
                                  maxWidth: "80px",
                                  maxHeight: "80px",
                                  display: "block",
                                  margin: "0 auto 12px auto",
                                  borderRadius: "12px",
                                }}
                              />
                              <p
                                style={{
                                  fontSize: "13px",
                                  color: "#ffffff",
                                  margin: "0",
                                  lineHeight: "1.4",
                                  fontWeight: "600",
                                }}
                              >
                                Air
                              </p>
                              <p
                                style={{
                                  fontSize: "11px",
                                  color: "#b0c4de",
                                  margin: "4px 0 0 0",
                                  lineHeight: "1.3",
                                }}
                              >
                                Free & visionary
                              </p>
                            </div>
                          </td>

                          {/* Space */}
                          <td
                            width="50%"
                            className="elements-grid-item"
                            valign="top"
                            style={{
                              padding: "0 8px",
                              verticalAlign: "top",
                              textAlign: "center",
                              width: "50%",
                            }}
                          >
                            <div
                              style={{
                                backgroundColor: "#0a0a0a",
                                borderRadius: "16px",
                                border: "1px solid rgba(118, 198, 255, 0.15)",
                                padding: "20px 12px",
                                width: "100%",
                                maxWidth: "100%",
                                boxSizing: "border-box",
                                margin: "0 auto",
                              }}
                            >
                              <img
                                src="https://i.ibb.co/Xxj47Vh5/space.png"
                                alt="Space"
                                width={80}
                                height={80}
                                style={{
                                  width: "80px",
                                  height: "80px",
                                  maxWidth: "80px",
                                  maxHeight: "80px",
                                  display: "block",
                                  margin: "0 auto 12px auto",
                                  borderRadius: "12px",
                                }}
                              />
                              <p
                                style={{
                                  fontSize: "13px",
                                  color: "#ffffff",
                                  margin: "0",
                                  lineHeight: "1.4",
                                  fontWeight: "600",
                                }}
                              >
                                Space
                              </p>
                              <p
                                style={{
                                  fontSize: "11px",
                                  color: "#b0c4de",
                                  margin: "4px 0 0 0",
                                  lineHeight: "1.3",
                                }}
                              >
                                Infinite & expansive
                              </p>
                            </div>
                          </td>
                        </tr>

                        {/* Row 3: Earth (mobile only, single centered) */}
                        <tr
                          className="elements-row-3 elements-mobile-only"
                          style={{ display: "none", textAlign: "center" }}
                        >
                          {/* Earth */}
                          <td
                            width="100%"
                            className="elements-grid-item"
                            valign="top"
                            style={{
                              padding: "0",
                              verticalAlign: "top",
                              textAlign: "center",
                              width: "100%",
                            }}
                          >
                            <div
                              style={{
                                backgroundColor: "#0a0a0a",
                                borderRadius: "16px",
                                border: "1px solid rgba(118, 198, 255, 0.15)",
                                padding: "20px 12px",
                                width: "200px",
                                maxWidth: "100%",
                                margin: "0 auto",
                                boxSizing: "border-box",
                                display: "inline-block",
                              }}
                            >
                              <img
                                src="https://i.ibb.co/3543VbnW/earth.png"
                                alt="Earth"
                                width={80}
                                height={80}
                                style={{
                                  width: "80px",
                                  height: "80px",
                                  maxWidth: "80px",
                                  maxHeight: "80px",
                                  display: "block",
                                  margin: "0 auto 12px auto",
                                  borderRadius: "12px",
                                }}
                              />
                              <p
                                style={{
                                  fontSize: "13px",
                                  color: "#ffffff",
                                  margin: "0",
                                  lineHeight: "1.4",
                                  fontWeight: "600",
                                }}
                              >
                                Earth
                              </p>
                              <p
                                style={{
                                  fontSize: "11px",
                                  color: "#b0c4de",
                                  margin: "4px 0 0 0",
                                  lineHeight: "1.3",
                                }}
                              >
                                Grounded & stable
                              </p>
                            </div>
                          </td>
                        </tr>
                      </table>
                    </div>

                    {/* Investment Personas Points */}
                    <div
                      style={{
                        backgroundColor: "#0a0a0a",
                        borderRadius: "20px",
                        border: "1px solid rgba(118, 198, 255, 0.15)",
                        padding: "32px 28px",
                        margin: "60px auto 50px auto",
                        maxWidth: "580px",
                        boxSizing: "border-box",
                      }}
                    >
                      <h3
                        style={{
                          fontSize: "22px",
                          fontWeight: "700",
                          color: "#ffffff",
                          margin: "0 0 24px 0",
                          textAlign: "center",
                          lineHeight: "1.2",
                        }}
                      >
                        Investment Personas:
                      </h3>

                      <table
                        role="presentation"
                        cellSpacing="0"
                        cellPadding="0"
                        border={0}
                        width="100%"
                      >
                        {/* Planner */}
                        <tr>
                          <td
                            style={{
                              padding: "0 0 16px 0",
                              verticalAlign: "top",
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
                                    width: "8px",
                                    verticalAlign: "top",
                                    paddingTop: "8px",
                                    paddingRight: "12px",
                                  }}
                                >
                                  <div
                                    style={{
                                      width: "6px",
                                      height: "6px",
                                      borderRadius: "50%",
                                      backgroundColor: "#76c6ff",
                                      margin: "0",
                                    }}
                                  />
                                </td>
                                <td
                                  style={{
                                    verticalAlign: "top",
                                    color: "#ffffff",
                                    fontSize: "16px",
                                    lineHeight: "1.6",
                                    fontWeight: "500",
                                  }}
                                >
                                  <span
                                    style={{
                                      color: "#76c6ff",
                                      fontWeight: "700",
                                    }}
                                  >
                                    Planner
                                  </span>{" "}
                                  — Strategic and methodical approach to
                                  investing
                                </td>
                              </tr>
                            </table>
                          </td>
                        </tr>

                        {/* Visionary */}
                        <tr>
                          <td
                            style={{
                              padding: "0 0 16px 0",
                              verticalAlign: "top",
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
                                    width: "8px",
                                    verticalAlign: "top",
                                    paddingTop: "8px",
                                    paddingRight: "12px",
                                  }}
                                >
                                  <div
                                    style={{
                                      width: "6px",
                                      height: "6px",
                                      borderRadius: "50%",
                                      backgroundColor: "#76c6ff",
                                      margin: "0",
                                    }}
                                  />
                                </td>
                                <td
                                  style={{
                                    verticalAlign: "top",
                                    color: "#ffffff",
                                    fontSize: "16px",
                                    lineHeight: "1.6",
                                    fontWeight: "500",
                                  }}
                                >
                                  <span
                                    style={{
                                      color: "#76c6ff",
                                      fontWeight: "700",
                                    }}
                                  >
                                    Visionary
                                  </span>{" "}
                                  — Forward-thinking with growth-focused
                                  strategies
                                </td>
                              </tr>
                            </table>
                          </td>
                        </tr>

                        {/* Safeguard */}
                        <tr>
                          <td
                            style={{
                              padding: "0",
                              verticalAlign: "top",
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
                                    width: "8px",
                                    verticalAlign: "top",
                                    paddingTop: "8px",
                                    paddingRight: "12px",
                                  }}
                                >
                                  <div
                                    style={{
                                      width: "6px",
                                      height: "6px",
                                      borderRadius: "50%",
                                      backgroundColor: "#76c6ff",
                                      margin: "0",
                                    }}
                                  />
                                </td>
                                <td
                                  style={{
                                    verticalAlign: "top",
                                    color: "#ffffff",
                                    fontSize: "16px",
                                    lineHeight: "1.6",
                                    fontWeight: "500",
                                  }}
                                >
                                  <span
                                    style={{
                                      color: "#76c6ff",
                                      fontWeight: "700",
                                    }}
                                  >
                                    Safeguard
                                  </span>{" "}
                                  — Risk-aware with a focus on protection and
                                  stability
                                </td>
                              </tr>
                            </table>
                          </td>
                        </tr>
                      </table>
                    </div>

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
                        Join the waitlist to take the short persona quiz and get
                        a bespoke starter pack:
                      </p>

                      {/* Primary CTA - Waitlist */}
                      <table
                        role="presentation"
                        cellSpacing="0"
                        cellPadding="0"
                        border={0}
                        style={{
                          width: "100%",
                          margin: "0 auto",
                          textAlign: "center",
                        }}
                      >
                        <tr>
                          <td style={{ textAlign: "center" }}>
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
                              Take Persona Quiz & Join Waitlist 🎯
                            </a>
                          </td>
                        </tr>
                      </table>

                      {/* P.S. Note */}
                      <p
                        className="mobile-text"
                        style={{
                          fontSize: "15px",
                          color: "#8fa4c1",
                          margin: "30px 0 0 0",
                          lineHeight: "1.6",
                          textAlign: "center",
                          maxWidth: "500px",
                          marginLeft: "auto",
                          marginRight: "auto",
                          fontStyle: "italic",
                        }}
                      >
                        P.S. Persona quiz takers get priority{" "}
                        <span
                          style={{
                            color: "#76c6ff",
                            fontWeight: "600",
                          }}
                        >
                          Spinwheel
                        </span>{" "}
                        entries. Don&apos;t miss out.
                      </p>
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
                      Cheers,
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
                      backgroundColor: "#060606",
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

export default FiveDaysToGoEmail;
