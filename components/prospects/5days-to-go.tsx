/* eslint-disable @next/next/no-img-element */
import React from "react";
import { getAllImageUrls } from "@/lib/email-images";

// Premium 8 Days to Go Email for Savart Gen4
// Super Premium Design with Premium Cards, Gradients, and UI/UX Laws Applied

type ImageUrls = ReturnType<typeof getAllImageUrls>;

interface EightDaysToGoEmailProps {
  recipientName?: string;
  waitlistUrl?: string;
  imageUrls?: ImageUrls;
}

const EightDaysToGoEmail = ({
  recipientName = "Valued Supporter",
  waitlistUrl = "https://savart.com/waitlist",
  imageUrls,
}: EightDaysToGoEmailProps = {}) => {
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
          See the advice — simulate a personal recommendation today - Savart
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
            
            /* Universal mobile card stacking - applies to all screens under 601px */
            @media only screen and (max-width: 600px) {
              /* Force table to block */
              table[class*="mobile-grid"],
              table.mobile-grid {
                display: block !important;
                width: 100% !important;
                max-width: 100% !important;
              }
              
              /* Force table rows to block */
              table[class*="mobile-grid"] tr,
              tr[class*="mobile-grid"],
              tr.mobile-grid {
                display: block !important;
                width: 100% !important;
                max-width: 100% !important;
              }
              
              /* Force table cells to block and full width */
              table[class*="mobile-grid"] td,
              td[class*="mobile-grid-item"],
              td.mobile-grid-item,
              td[width="33.33%"] {
                display: block !important;
                width: 100% !important;
                max-width: 100% !important;
                padding: 0 !important;
                padding-left: 0 !important;
                padding-right: 0 !important;
                padding-top: 0 !important;
                padding-bottom: 0 !important;
                margin: 0 auto 20px auto !important;
                float: none !important;
                clear: both !important;
                text-align: center !important;
              }
            }
            
            /* Tablet breakpoint - 600px to 800px */
            @media only screen and (min-width: 601px) and (max-width: 800px) {
              table[width="650"] {
                width: 100% !important;
                max-width: 600px !important;
              }
              
              .mobile-padding {
                padding: 40px 30px !important;
              }
              
              table[width="650"] > tbody > tr > td {
                padding-left: 30px !important;
                padding-right: 30px !important;
              }
              
              .hero-title { font-size: 36px !important; }
              .hero-subtitle { font-size: 32px !important; }
              
              h2[style*="fontSize: \"36px\""] { font-size: 30px !important; }
            }
            
            /* Small tablets and large phones - 480px to 600px */
            @media only screen and (min-width: 481px) and (max-width: 600px) {
              table[width="650"] {
                width: 100% !important;
                max-width: 100% !important;
              }
              
              .mobile-padding {
                padding: 36px 18px !important;
              }
              
              table[width="650"] > tbody > tr > td {
                padding-left: 18px !important;
                padding-right: 18px !important;
                padding-top: 36px !important;
                padding-bottom: 36px !important;
              }
              
              .hero-title { font-size: 30px !important; }
              .hero-subtitle { font-size: 26px !important; }
              
              h2[style*="fontSize: \"36px\""] { font-size: 26px !important; }
              
              /* Banner image responsive */
              .banner-image-container img {
                width: calc(100% - 32px) !important;
                max-width: 540px !important;
                height: auto !important;
                margin: 0 auto !important;
                display: block !important;
                image-rendering: -webkit-optimize-contrast !important;
                -ms-interpolation-mode: bicubic !important;
              }
              
              /* Side-by-side layout stacks on mobile */
              .visual-layout-table {
                display: block !important;
                width: 100% !important;
              }
              
              .visual-layout-table tr {
                display: block !important;
                width: 100% !important;
              }
              
              .visual-layout-table td {
                display: block !important;
                width: 100% !important;
                padding: 0 !important;
                margin-bottom: 30px !important;
              }
              
              .sim-image-container img {
                width: 100% !important;
                max-width: 100% !important;
                height: auto !important;
                margin: 0 auto !important;
              }
            }
            
            /* Base mobile styles - up to 600px */
            @media only screen and (max-width: 600px) {
              /* CRITICAL: Force table rows and cells to stack on mobile */
              table.mobile-grid,
              .mobile-grid {
                display: block !important;
                width: 100% !important;
              }
              
              table.mobile-grid tr,
              .mobile-grid tr {
                display: block !important;
                width: 100% !important;
              }
              
              table.mobile-grid td,
              .mobile-grid-item,
              td.mobile-grid-item,
              td[width="33.33%"] {
                display: block !important;
                width: 100% !important;
                max-width: 100% !important;
                padding: 0 !important;
                padding-left: 0 !important;
                padding-right: 0 !important;
                margin: 0 auto 20px auto !important;
                float: none !important;
                clear: both !important;
              }
              
              /* Container - Prevent edge-to-edge */
              body { margin: 0 !important; padding: 0 !important; }
              .container { 
                width: 100% !important; 
                max-width: 100% !important;
                padding-left: 16px !important;
                padding-right: 16px !important;
                box-sizing: border-box !important;
              }
              
              /* Main wrapper - Add side padding */
              table[width="650"] {
                width: 100% !important;
                max-width: 100% !important;
                margin: 0 !important;
              }
              
              /* All outer table cells - Consistent padding */
              table[width="650"] > tbody > tr > td {
                padding-left: 16px !important;
                padding-right: 16px !important;
                padding-top: 32px !important;
                padding-bottom: 32px !important;
              }
              
              /* Section padding class */
              .mobile-padding { 
                padding: 32px 16px !important;
                padding-left: 16px !important;
                padding-right: 16px !important;
              }
              
              /* Typography */
              .hero-title { 
                font-size: 28px !important; 
                line-height: 1.3 !important;
                margin-bottom: 16px !important;
              }
              .hero-subtitle { 
                font-size: 24px !important; 
                line-height: 1.3 !important;
              }
              
              h2[style*="fontSize: \"36px\""] { 
                font-size: 24px !important; 
                margin-bottom: 24px !important;
              }
              
              h3 { 
                font-size: 18px !important; 
                margin-bottom: 10px !important;
              }
              
              p[style*="fontSize: \"18px\""] { 
                font-size: 16px !important; 
                line-height: 1.5 !important;
                margin-bottom: 16px !important;
              }
              
              p[style*="fontSize: \"16px\""] { 
                font-size: 14px !important; 
                line-height: 1.5 !important;
                margin-bottom: 14px !important;
              }
              
              /* Force remove padding from elements */
              h1, h2, h3, p {
                margin-left: auto !important;
                margin-right: auto !important;
                padding-left: 0 !important;
                padding-right: 0 !important;
              }
              
              p[style*="maxWidth"] {
                max-width: calc(100% - 32px) !important;
                margin-left: auto !important;
                margin-right: auto !important;
              }
              
              /* Button */
              .mobile-button {
                display: block !important;
                width: calc(100% - 32px) !important;
                max-width: 320px !important;
                padding: 16px 24px !important;
                margin: 20px auto !important;
                text-align: center !important;
                box-sizing: border-box !important;
                font-size: 14px !important;
              }
              
              a[style*="padding: \"20px 48px\""] {
                padding: 16px 24px !important;
                display: block !important;
                width: calc(100% - 32px) !important;
                max-width: 320px !important;
                margin: 20px auto !important;
                box-sizing: border-box !important;
              }
              
              /* Banner image responsive */
              .banner-image-container {
                text-align: center !important;
                margin-bottom: 30px !important;
              }
              
              .banner-image-container img {
                width: calc(100% - 32px) !important;
                max-width: 480px !important;
                height: auto !important;
                margin: 0 auto !important;
                display: block !important;
                image-rendering: -webkit-optimize-contrast !important;
                -ms-interpolation-mode: bicubic !important;
              }
              
              /* Benefits list */
              .benefit-item {
                margin-bottom: 20px !important;
                text-align: left !important;
              }
              
              /* Side-by-side layout stacks on mobile */
              .visual-layout-table {
                display: block !important;
                width: 100% !important;
              }
              
              .visual-layout-table tr {
                display: block !important;
                width: 100% !important;
              }
              
              .visual-layout-table td {
                display: block !important;
                width: 100% !important;
                padding: 0 !important;
                margin-bottom: 30px !important;
              }
              
              .sim-image-container img {
                width: 100% !important;
                max-width: 100% !important;
                height: auto !important;
                margin: 0 auto !important;
              }
              
              /* Center text on mobile */
              h1:not([style*="textAlign"]), 
              h2:not([style*="textAlign"]), 
              h3:not([style*="textAlign"]), 
              p:not([style*="textAlign"]) {
                text-align: center !important;
              }
              
              /* Hero section responsive */
              .hero-section {
                padding: 36px 24px !important;
                margin-bottom: 40px !important;
                border-radius: 24px !important;
              }
            }
            
            /* Standard phones - 360px to 480px */
            @media only screen and (min-width: 361px) and (max-width: 480px) {
              table[width="650"] > tbody > tr > td {
                padding-left: 14px !important;
                padding-right: 14px !important;
                padding-top: 30px !important;
                padding-bottom: 30px !important;
              }
              
              .mobile-padding { 
                padding: 30px 14px !important;
                padding-left: 14px !important;
                padding-right: 14px !important;
              }
              
              .hero-title { font-size: 29px !important; }
              .hero-subtitle { font-size: 25px !important; }
              
              h2[style*="fontSize: \"36px\""] { font-size: 23px !important; }
              
              .banner-image-container img {
                width: calc(100% - 32px) !important;
                max-width: 450px !important;
                height: auto !important;
              }
              
              .hero-section {
                padding: 32px 20px !important;
                margin-bottom: 36px !important;
              }
            }
            
            /* Desktop optimization - above 800px */
            @media only screen and (min-width: 801px) {
              table[width="650"] {
                max-width: 650px !important;
              }
              
              .mobile-padding {
                padding: 50px 40px !important;
              }
              
              /* Banner image - Full size on desktop */
              .banner-image-container img {
                width: 600px !important;
                max-width: 600px !important;
                height: auto !important;
                margin: 0 auto !important;
                display: block !important;
                image-rendering: -webkit-optimize-contrast !important;
                -ms-interpolation-mode: bicubic !important;
              }
              
              /* Ensure all cards have same height on desktop - use table cell height matching */
              .mobile-grid td {
                height: 100% !important;
                vertical-align: top !important;
              }
              
              .card-wrapper {
                height: 280px !important;
                min-height: 280px !important;
                max-height: 280px !important;
              }
              
              /* Ensure table cells don't overflow */
              .mobile-grid td[width="33.33%"] {
                width: 33.33% !important;
                max-width: 33.33% !important;
                box-sizing: border-box !important;
              }
            }
            
            /* Landscape orientation */
            @media only screen and (max-width: 600px) and (orientation: landscape) {
              .mobile-padding {
                padding: 24px 16px !important;
              }
              
              table[width="650"] > tbody > tr > td {
                padding-top: 24px !important;
                padding-bottom: 24px !important;
              }
              
              .hero-title { font-size: 28px !important; }
              .hero-subtitle { font-size: 24px !important; }
              
              h2 {
                margin-bottom: 24px !important;
              }
            }
            
            /* Extra small devices - iPhone SE and similar */
            @media only screen and (max-width: 375px) {
              table[width="650"] > tbody > tr > td {
                padding-left: 12px !important;
                padding-right: 12px !important;
              }
              
              .mobile-padding {
                padding: 28px 12px !important;
              }
              
              .hero-title { font-size: 27px !important; }
              .hero-subtitle { font-size: 23px !important; }
              
              h2[style*="fontSize: \"36px\""] { font-size: 22px !important; }
              
              .banner-image-container img {
                width: calc(100% - 32px) !important;
                max-width: 420px !important;
                height: auto !important;
              }
              
              .mobile-button {
                padding: 14px 20px !important;
                font-size: 13px !important;
              }
              
              .hero-section {
                padding: 28px 16px !important;
                margin-bottom: 32px !important;
                border-radius: 20px !important;
              }
            }
            
            /* Very small devices - 320px */
            @media only screen and (max-width: 320px) {
              .mobile-padding {
                padding: 24px 10px !important;
              }
              
              table[width="650"] > tbody > tr > td {
                padding-left: 10px !important;
                padding-right: 10px !important;
              }
              
              .hero-title { font-size: 26px !important; }
              .hero-subtitle { font-size: 22px !important; }
              
              .banner-image-container img {
                width: calc(100% - 32px) !important;
                max-width: 390px !important;
                height: auto !important;
              }
              
              .hero-section {
                padding: 24px 12px !important;
                margin-bottom: 28px !important;
                border-radius: 18px !important;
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
                    <div style={{ marginBottom: "30px", textAlign: "center" }}>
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
                        src={images.banner8DaysToGo}
                        alt="8 Days to Go"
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

                    {/* Premium Hero Section with Gradient Accent - Short & Visual */}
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

                      {/* Short, Punchy Headline */}
                      <h2
                        style={{
                          fontSize: "32px",
                          fontWeight: "700",
                          color: "#ffffff",
                          margin: "0 0 16px 0",
                          lineHeight: "1.2",
                          letterSpacing: "-0.5px",
                          textAlign: "center",
                        }}
                        className="mobile-title"
                      >
                        Curious how{" "}
                        <span
                          style={{
                            background:
                              "linear-gradient(135deg, #76c6ff 0%, #64b5f6 100%)",
                            WebkitBackgroundClip: "text",
                            WebkitTextFillColor: "transparent",
                            backgroundClip: "text",
                          }}
                        >
                          Gen4
                        </span>{" "}
                        would advise you?
                      </h2>

                      {/* Short Value Prop */}
                      <p
                        className="mobile-text"
                        style={{
                          fontSize: "16px",
                          color: "#b0c4de",
                          margin: "0",
                          lineHeight: "1.6",
                          textAlign: "center",
                          maxWidth: "480px",
                          marginLeft: "auto",
                          marginRight: "auto",
                        }}
                      >
                        Try a simulated advice request and see a{" "}
                        <span
                          style={{
                            color: "#76c6ff",
                            fontWeight: "600",
                          }}
                        >
                          personalised recommendation
                        </span>{" "}
                        from our upgraded APART AI engine.
                      </p>
                    </div>

                    {/* Section Header */}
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
                      What you&apos;ll receive:
                    </h2>

                    {/* Benefits Grid Layout - 3 Cards */}
                    <table
                      role="presentation"
                      cellSpacing="0"
                      cellPadding="0"
                      border={0}
                      width="100%"
                      className="mobile-grid"
                      align="center"
                      style={{
                        margin: "0 auto 50px auto",
                        width: "100%",
                        maxWidth: "100%",
                        tableLayout: "fixed",
                      }}
                    >
                      <tr
                        className="mobile-grid"
                        style={{ verticalAlign: "top" }}
                      >
                        {/* Benefit 1: Step-by-step recommendation */}
                        <td
                          className="mobile-grid-item"
                          width="33.33%"
                          valign="top"
                          align="center"
                          style={{
                            padding: "0 6px 20px 0",
                            verticalAlign: "top",
                            textAlign: "center",
                            width: "33.33%",
                            height: "100%",
                            boxSizing: "border-box",
                          }}
                        >
                          <div
                            className="card-wrapper"
                            style={{
                              backgroundColor: "#0a0a0a",
                              borderRadius: "24px",
                              border: "1px solid rgba(255, 255, 255, 0.1)",
                              padding: "36px 20px",
                              margin: "0 auto",
                              minHeight: "280px",
                              height: "100%",
                              overflow: "visible",
                              width: "100%",
                              maxWidth: "100%",
                              boxSizing: "border-box",
                            }}
                          >
                            <table
                              role="presentation"
                              cellSpacing="0"
                              cellPadding="0"
                              border={0}
                              style={{
                                width: "100%",
                                margin: "0 auto",
                                tableLayout: "fixed",
                              }}
                            >
                              <tr>
                                <td
                                  align="center"
                                  valign="top"
                                  style={{
                                    textAlign: "center",
                                    paddingBottom: "20px",
                                    paddingTop: "0",
                                    paddingLeft: "0",
                                    paddingRight: "0",
                                    verticalAlign: "top",
                                  }}
                                >
                                  <img
                                    src={images.fileIcon}
                                    alt="Step-by-step Icon"
                                    width={48}
                                    height={48}
                                    loading="eager"
                                    style={{
                                      width: "48px",
                                      height: "48px",
                                      maxWidth: "48px",
                                      maxHeight: "48px",
                                      display: "block",
                                      margin: "0 auto",
                                      padding: "0",
                                    }}
                                  />
                                </td>
                              </tr>
                              <tr>
                                <td
                                  valign="top"
                                  style={{
                                    textAlign: "center",
                                    verticalAlign: "top",
                                    padding: "0",
                                    margin: "0",
                                    width: "100%",
                                    maxWidth: "100%",
                                    boxSizing: "border-box",
                                  }}
                                >
                                  <h3
                                    style={{
                                      fontSize: "20px",
                                      fontWeight: "700",
                                      color: "#ffffff",
                                      margin: "0 0 12px 0",
                                      padding: "0",
                                      lineHeight: "1.3",
                                      width: "100%",
                                      maxWidth: "100%",
                                      boxSizing: "border-box",
                                    }}
                                    className="mobile-subtitle"
                                  >
                                    Clear Simulation
                                  </h3>
                                  <p
                                    style={{
                                      fontSize: "15px",
                                      color: "#b0c4de",
                                      margin: "0",
                                      padding: "0",
                                      lineHeight: "1.6",
                                      wordWrap: "break-word",
                                      overflowWrap: "break-word",
                                      width: "100%",
                                      maxWidth: "100%",
                                      boxSizing: "border-box",
                                    }}
                                  >
                                    Step-by-step simulated recommendation
                                  </p>
                                </td>
                              </tr>
                            </table>
                          </div>
                        </td>

                        {/* Benefit 2: Risk Profile */}
                        <td
                          className="mobile-grid-item"
                          width="33.33%"
                          valign="top"
                          align="center"
                          style={{
                            padding: "0 6px 20px 6px",
                            verticalAlign: "top",
                            textAlign: "center",
                            width: "33.33%",
                            height: "100%",
                            boxSizing: "border-box",
                          }}
                        >
                          <div
                            className="card-wrapper"
                            style={{
                              backgroundColor: "#0a0a0a",
                              borderRadius: "24px",
                              border: "1px solid rgba(255, 255, 255, 0.1)",
                              padding: "36px 20px",
                              margin: "0 auto",
                              minHeight: "280px",
                              height: "100%",
                              overflow: "visible",
                              width: "100%",
                              maxWidth: "100%",
                              boxSizing: "border-box",
                            }}
                          >
                            <table
                              role="presentation"
                              cellSpacing="0"
                              cellPadding="0"
                              border={0}
                              style={{
                                width: "100%",
                                margin: "0 auto",
                                tableLayout: "fixed",
                              }}
                            >
                              <tr>
                                <td
                                  align="center"
                                  valign="top"
                                  style={{
                                    textAlign: "center",
                                    paddingBottom: "20px",
                                    paddingTop: "0",
                                    paddingLeft: "0",
                                    paddingRight: "0",
                                    verticalAlign: "top",
                                  }}
                                >
                                  <img
                                    src={images.userIcon}
                                    alt="Risk Profile Icon"
                                    width={48}
                                    height={48}
                                    loading="eager"
                                    style={{
                                      width: "48px",
                                      height: "48px",
                                      maxWidth: "48px",
                                      maxHeight: "48px",
                                      display: "block",
                                      margin: "0 auto",
                                      padding: "0",
                                    }}
                                  />
                                </td>
                              </tr>
                              <tr>
                                <td
                                  valign="top"
                                  style={{
                                    textAlign: "center",
                                    verticalAlign: "top",
                                    padding: "0",
                                    margin: "0",
                                    width: "100%",
                                    maxWidth: "100%",
                                    boxSizing: "border-box",
                                  }}
                                >
                                  <h3
                                    style={{
                                      fontSize: "20px",
                                      fontWeight: "700",
                                      color: "#ffffff",
                                      margin: "0 0 12px 0",
                                      padding: "0",
                                      lineHeight: "1.3",
                                      width: "100%",
                                      maxWidth: "100%",
                                      boxSizing: "border-box",
                                    }}
                                    className="mobile-subtitle"
                                  >
                                    Risk Profile
                                  </h3>
                                  <p
                                    style={{
                                      fontSize: "15px",
                                      color: "#b0c4de",
                                      margin: "0",
                                      padding: "0",
                                      lineHeight: "1.6",
                                      wordWrap: "break-word",
                                      overflowWrap: "break-word",
                                      width: "100%",
                                      maxWidth: "100%",
                                      boxSizing: "border-box",
                                    }}
                                  >
                                    Expected outcomes explained simply
                                  </p>
                                </td>
                              </tr>
                            </table>
                          </div>
                        </td>

                        {/* Benefit 3: Next Action */}
                        <td
                          className="mobile-grid-item"
                          width="33.33%"
                          valign="top"
                          align="center"
                          style={{
                            padding: "0 0 20px 6px",
                            verticalAlign: "top",
                            textAlign: "center",
                            width: "33.33%",
                            height: "100%",
                            boxSizing: "border-box",
                          }}
                        >
                          <div
                            className="card-wrapper"
                            style={{
                              backgroundColor: "#0a0a0a",
                              borderRadius: "24px",
                              border: "1px solid rgba(255, 255, 255, 0.1)",
                              padding: "36px 20px",
                              margin: "0 auto",
                              minHeight: "280px",
                              height: "100%",
                              overflow: "visible",
                              width: "100%",
                              maxWidth: "100%",
                              boxSizing: "border-box",
                            }}
                          >
                            <table
                              role="presentation"
                              cellSpacing="0"
                              cellPadding="0"
                              border={0}
                              style={{
                                width: "100%",
                                margin: "0 auto",
                                tableLayout: "fixed",
                              }}
                            >
                              <tr>
                                <td
                                  align="center"
                                  valign="top"
                                  style={{
                                    textAlign: "center",
                                    paddingBottom: "20px",
                                    paddingTop: "0",
                                    paddingLeft: "0",
                                    paddingRight: "0",
                                    verticalAlign: "top",
                                  }}
                                >
                                  <img
                                    src={images.helpIcon}
                                    alt="Next Action Icon"
                                    width={48}
                                    height={48}
                                    loading="eager"
                                    style={{
                                      width: "48px",
                                      height: "48px",
                                      maxWidth: "48px",
                                      maxHeight: "48px",
                                      display: "block",
                                      margin: "0 auto",
                                      padding: "0",
                                    }}
                                  />
                                </td>
                              </tr>
                              <tr>
                                <td
                                  valign="top"
                                  style={{
                                    textAlign: "center",
                                    verticalAlign: "top",
                                    padding: "0",
                                    margin: "0",
                                    width: "100%",
                                    maxWidth: "100%",
                                    boxSizing: "border-box",
                                  }}
                                >
                                  <h3
                                    style={{
                                      fontSize: "20px",
                                      fontWeight: "700",
                                      color: "#ffffff",
                                      margin: "0 0 12px 0",
                                      padding: "0",
                                      lineHeight: "1.3",
                                      width: "100%",
                                      maxWidth: "100%",
                                      boxSizing: "border-box",
                                    }}
                                    className="mobile-subtitle"
                                  >
                                    Next Action
                                  </h3>
                                  <p
                                    style={{
                                      fontSize: "15px",
                                      color: "#b0c4de",
                                      margin: "0",
                                      padding: "0",
                                      lineHeight: "1.6",
                                      wordWrap: "break-word",
                                      overflowWrap: "break-word",
                                      width: "100%",
                                      maxWidth: "100%",
                                      boxSizing: "border-box",
                                    }}
                                  >
                                    Suggested action (no commitment)
                                  </p>
                                </td>
                              </tr>
                            </table>
                          </div>
                        </td>
                      </tr>
                    </table>

                    {/* Premium CTA Section - Applying Fitts's Law (large clickable area) */}
                    <div
                      style={{
                        marginTop: "40px",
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
                        Sign up to access the simulation and{" "}
                        <span
                          style={{
                            color: "#76c6ff",
                            fontWeight: "600",
                          }}
                        >
                          spin for extra rewards
                        </span>
                      </p>

                      {/* Premium CTA Button with Gradient - Applying Von Restorff Effect */}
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
                              Access Simulation & Spin to Win 🎁
                            </a>
                          </td>
                        </tr>
                      </table>
                    </div>

                    {/* Premium Closing - Applying Serial Position Effect */}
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
                      Best,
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

export default EightDaysToGoEmail;
