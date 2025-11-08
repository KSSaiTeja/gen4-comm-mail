/* eslint-disable @next/next/no-img-element */
import React from "react";
import { getAllImageUrls } from "@/lib/email-images";

// Premium Rewards Teaser Email for Savart Gen4
// Super Premium Design with Premium Cards, Gradients, and UI/UX Laws Applied

type ImageUrls = ReturnType<typeof getAllImageUrls>;

interface RewardsTeaserEmailProps {
  recipientName?: string;
  waitlistUrl?: string;
  imageUrls?: ImageUrls;
}

const RewardsTeaserEmail = ({
  recipientName = "Valued Supporter",
  waitlistUrl = "https://savart.com/waitlist",
  imageUrls,
}: RewardsTeaserEmailProps = {}) => {
  // Use provided URLs or get from environment
  const images = imageUrls || getAllImageUrls();

  return (
    <html>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta httpEquiv="X-UA-Compatible" content="IE=edge" />
        <meta name="x-apple-disable-message-reformatting" />
        <title>Earn Exclusive Rewards before Gen4 goes live - Savart</title>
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
              
              .card-wrapper {
                padding: 34px 26px !important;
                height: 280px !important;
                min-height: 280px !important;
                max-height: 280px !important;
              }
              
              /* Keep 3-column layout on tablets */
              .mobile-grid-item {
                width: 31% !important;
                display: inline-block !important;
                margin-bottom: 20px !important;
                padding-left: 8px !important;
                padding-right: 8px !important;
              }
              
              td[width="33.33%"] {
                width: 31% !important;
                display: inline-block !important;
              }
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
              
              .card-wrapper {
                padding: 30px 22px !important;
                height: 260px !important;
                min-height: 260px !important;
                max-height: 260px !important;
              }
              
              /* Stack cards on smaller tablets */
              .mobile-grid {
                text-align: center !important;
                margin: 0 auto !important;
              }
              
              .mobile-grid tr {
                display: block !important;
                width: 100% !important;
              }
              
              .mobile-grid-item {
                width: 100% !important;
                display: block !important;
                padding: 0 !important;
                padding-left: 0 !important;
                padding-right: 0 !important;
                margin: 0 auto 20px auto !important;
                text-align: center !important;
                float: none !important;
              }
              
              td[width="33.33%"] {
                width: 100% !important;
                display: block !important;
                padding: 0 !important;
                padding-left: 0 !important;
                padding-right: 0 !important;
                margin: 0 auto 20px auto !important;
                text-align: center !important;
                float: none !important;
              }
              
              .card-wrapper {
                margin-left: auto !important;
                margin-right: auto !important;
              }
              
              /* Images */
              img[width="135"] { width: 128px !important; max-width: 128px !important; }
              img[width="48"] { width: 44px !important; max-width: 44px !important; height: 44px !important; }
              
              /* Countdown image responsive */
              .countdown-image-container {
                text-align: center !important;
                margin-bottom: 30px !important;
              }
              
              .countdown-image-container img {
                width: calc(100% - 32px) !important;
                max-width: 540px !important;
                height: auto !important;
                margin: 0 auto !important;
                display: block !important;
                image-rendering: -webkit-optimize-contrast !important;
                -ms-interpolation-mode: bicubic !important;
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
              
              /* Images */
              img[width="135"] { 
                width: 90px !important; 
                max-width: 90px !important;
                height: 28px !important;
                margin: 0 auto !important;
              }
              
              img[width="48"] {
                width: 40px !important;
                max-width: 40px !important;
                height: 40px !important;
                margin: 0 auto 20px auto !important;
              }
              
              /* Countdown image responsive */
              img[width="600"] {
                width: calc(100% - 32px) !important;
                max-width: 480px !important;
                height: auto !important;
                margin: 0 auto !important;
                display: block !important;
                image-rendering: -webkit-optimize-contrast !important;
                -ms-interpolation-mode: bicubic !important;
              }
              
              .countdown-image-container {
                text-align: center !important;
                margin-bottom: 24px !important;
              }
              
              /* Grid Layouts - Stack cards */
              .mobile-grid { 
                display: block !important; 
                text-align: center !important;
                width: 100% !important;
                margin: 0 auto !important;
              }
              
              /* Force table rows to break */
              .mobile-grid tr {
                display: block !important;
                width: 100% !important;
              }
              
              .mobile-grid-item { 
                width: 100% !important; 
                display: block !important;
                margin: 0 auto 20px auto !important; 
                padding: 0 !important;
                padding-left: 0 !important;
                padding-right: 0 !important;
                padding-top: 0 !important;
                padding-bottom: 0 !important;
                text-align: center !important;
                float: none !important;
              }
              
              /* Force all width percentages to 100% */
              td[width="33.33%"] { 
                width: 100% !important; 
                display: block !important; 
                padding: 0 !important;
                padding-left: 0 !important;
                padding-right: 0 !important;
                padding-top: 0 !important;
                padding-bottom: 0 !important;
                margin: 0 auto 20px auto !important;
                text-align: center !important;
                float: none !important;
              }
              
              /* Cards - Responsive height and padding */
              .card-wrapper { 
                padding: 28px 20px !important;
                height: auto !important;
                min-height: 240px !important;
                max-height: none !important;
                width: 100% !important;
                max-width: 100% !important;
                margin-left: auto !important;
                margin-right: auto !important;
                margin-bottom: 20px !important;
                box-sizing: border-box !important;
                display: block !important;
                text-align: center !important;
                float: none !important;
              }
              
              /* Ensure table cells are centered */
              td[class*="mobile-grid-item"] {
                text-align: center !important;
              }
              
              /* Outlook and Gmail compatibility */
              table.mobile-grid {
                text-align: center !important;
                margin: 0 auto !important;
              }
              
              table.mobile-grid tr {
                display: block !important;
                width: 100% !important;
              }
              
              /* Inner table cells - No side padding */
              table[role="presentation"] table[role="presentation"] td {
                padding-left: 0 !important;
                padding-right: 0 !important;
              }
              
              /* Ensure all tables are full width */
              table[role="presentation"] {
                width: 100% !important;
                max-width: 100% !important;
              }
              
              /* Section headers spacing */
              h2 {
                margin-bottom: 32px !important;
              }
              
              /* Paragraph spacing */
              p {
                margin-bottom: 16px !important;
              }
              
              /* Center text on mobile */
              h1:not([style*="textAlign"]), 
              h2:not([style*="textAlign"]), 
              h3:not([style*="textAlign"]), 
              p:not([style*="textAlign"]) {
                text-align: center !important;
              }
              
              /* Fix logo and image containers */
              div[style*="textAlign: \"center\""] {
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
              
              .card-wrapper {
                padding: 26px 18px !important;
                min-height: 230px !important;
                margin-left: auto !important;
                margin-right: auto !important;
              }
              
              .mobile-grid {
                justify-items: center !important;
                text-align: center !important;
                margin: 0 auto !important;
              }
              
              .mobile-grid-item {
                margin: 0 auto 20px auto !important;
                text-align: center !important;
              }
              
              td[width="33.33%"] {
                margin: 0 auto 20px auto !important;
                text-align: center !important;
              }
              
              img[width="48"] {
                width: 38px !important;
                max-width: 38px !important;
                height: 38px !important;
              }
              
              /* Countdown image responsive */
              img[width="600"] {
                width: calc(100% - 32px) !important;
                max-width: 450px !important;
                height: auto !important;
                margin: 0 auto !important;
                display: block !important;
                image-rendering: -webkit-optimize-contrast !important;
                -ms-interpolation-mode: bicubic !important;
              }
              
              .countdown-image-container {
                text-align: center !important;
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
              
              /* Ensure all cards have same height on desktop */
              .card-wrapper {
                height: 300px !important;
                min-height: 300px !important;
                max-height: 300px !important;
              }
              
              /* Countdown image - Full size on desktop */
              img[width="600"] {
                width: 600px !important;
                max-width: 600px !important;
                height: auto !important;
                margin: 0 auto !important;
                display: block !important;
                image-rendering: -webkit-optimize-contrast !important;
                -ms-interpolation-mode: bicubic !important;
              }
              
              .countdown-image-container {
                text-align: center !important;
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
              
              .card-wrapper {
                padding: 26px 18px !important;
                min-height: 220px !important;
              }
              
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
              
              .card-wrapper {
                padding: 24px 16px !important;
                min-height: 220px !important;
                margin-left: auto !important;
                margin-right: auto !important;
              }
              
              .mobile-grid {
                text-align: center !important;
                margin: 0 auto !important;
              }
              
              .mobile-grid tr {
                display: block !important;
                width: 100% !important;
              }
              
              .mobile-grid-item {
                width: 100% !important;
                display: block !important;
                padding: 0 !important;
                margin: 0 auto 20px auto !important;
                text-align: center !important;
                float: none !important;
              }
              
              td[width="33.33%"] {
                width: 100% !important;
                display: block !important;
                padding: 0 !important;
                margin: 0 auto 20px auto !important;
                text-align: center !important;
                float: none !important;
              }
              
              img[width="48"] {
                width: 36px !important;
                max-width: 36px !important;
                height: 36px !important;
              }
              
              /* Countdown image responsive */
              img[width="600"] {
                width: calc(100% - 32px) !important;
                max-width: 420px !important;
                height: auto !important;
                margin: 0 auto !important;
                display: block !important;
                image-rendering: -webkit-optimize-contrast !important;
                -ms-interpolation-mode: bicubic !important;
              }
              
              .countdown-image-container {
                text-align: center !important;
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
              
              .card-wrapper {
                padding: 22px 14px !important;
                min-height: 210px !important;
              }
              
              /* Countdown image responsive */
              img[width="600"] {
                width: calc(100% - 32px) !important;
                max-width: 390px !important;
                height: auto !important;
                margin: 0 auto !important;
                display: block !important;
                image-rendering: -webkit-optimize-contrast !important;
                -ms-interpolation-mode: bicubic !important;
              }
              
              .countdown-image-container {
                text-align: center !important;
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
          border="0"
          width="100%"
          style={{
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
                border="0"
                width="650"
                align="center"
                style={{
                  backgroundColor: "#000000",
                  margin: "0 auto",
                  maxWidth: "650px",
                }}
              >
                {/* Header Section */}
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
                        marginBottom: "20px",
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

                    {/* Countdown Image
                    <div
                      style={{
                        marginBottom: "30px",
                        textAlign: "center",
                      }}
                      className="countdown-image-container"
                    >
                      <img
                        src="https://i.ibb.co/tWjJfCM/7-Days-to-Go-v2.jpg"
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
                        className="mobile-image"
                      />
                    </div> */}

                    {/* Premium Hero Section with Gradient Accent */}
                    <div
                      className="hero-section"
                      style={{
                        background:
                          "linear-gradient(135deg, rgba(118, 198, 255, 0.08) 0%, rgba(118, 198, 255, 0.02) 100%)",
                        borderRadius: "32px",
                        border: "1px solid rgba(118, 198, 255, 0.15)",
                        padding: "50px 40px",
                        marginBottom: "50px",
                        width: "100%",
                        boxSizing: "border-box",
                        textAlign: "center",
                      }}
                    >
                      {/* Main Headline */}
                      <h1
                        className="hero-title mobile-title"
                        style={{
                          fontSize: "42px",
                          fontWeight: "700",
                          color: "#ffffff",
                          margin: "0 0 20px 0",
                          lineHeight: "1.2",
                          letterSpacing: "-0.5px",
                          textAlign: "center",
                        }}
                      >
                        <span style={{ fontStyle: "italic" }}>
                          Earn Exclusive Rewards
                        </span>
                        <br />
                        <span
                          className="hero-subtitle"
                          style={{
                            fontStyle: "italic",
                            fontSize: "48px",
                            background:
                              "linear-gradient(135deg, #76c6ff 0%, #64b5f6 100%)",
                            WebkitBackgroundClip: "text",
                            WebkitTextFillColor: "transparent",
                            backgroundClip: "text",
                          }}
                        >
                          Before Gen4 Goes Live
                        </span>
                      </h1>

                      {/* Greeting */}
                      <p
                        className="mobile-text"
                        style={{
                          fontSize: "18px",
                          color: "#b0c4de",
                          margin: "0 0 25px 0",
                          lineHeight: "1.6",
                          textAlign: "center",
                        }}
                      >
                        Hi {recipientName},
                      </p>

                      {/* Main Content */}
                      <p
                        className="mobile-text"
                        style={{
                          fontSize: "18px",
                          color: "#b0c4de",
                          margin: "0",
                          lineHeight: "1.6",
                          textAlign: "center",
                          maxWidth: "520px",
                          marginLeft: "auto",
                          marginRight: "auto",
                        }}
                      >
                        Big news: Savart Generation 4 is coming, and we&apos;re
                        rewarding early supporters. Before Gen4 launches, you
                        can join the waitlist and spin our launch wheel to win
                        monetary rewards and priority access.
                      </p>
                    </div>

                    {/* Why Join Section Header */}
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
                      Why join the waitlist now?
                    </h2>

                    {/* Premium Benefits Grid - 3 Cards */}
                    <table
                      role="presentation"
                      cellSpacing="0"
                      cellPadding="0"
                      border="0"
                      width="100%"
                      className="mobile-grid"
                      align="center"
                      style={{
                        margin: "0 auto",
                        width: "100%",
                        maxWidth: "100%",
                        tableLayout: "fixed",
                      }}
                    >
                      <tr className="mobile-grid">
                        {/* Benefit 1: Priority Access */}
                        <td
                          className="mobile-grid-item"
                          width="33.33%"
                          valign="top"
                          align="center"
                          style={{
                            padding: "0 8px 20px 0",
                            verticalAlign: "top",
                            textAlign: "center",
                            width: "33.33%",
                          }}
                        >
                          <div
                            className="card-wrapper"
                            style={{
                              backgroundColor: "#0a0a0a",
                              borderRadius: "24px",
                              border: "1px solid rgba(255, 255, 255, 0.1)",
                              padding: "36px 28px",
                              margin: "0 auto",
                              minHeight: "300px",
                              height: "100%",
                              overflow: "hidden",
                              width: "100%",
                              maxWidth: "100%",
                              boxSizing: "border-box",
                            }}
                          >
                            <table
                              role="presentation"
                              cellSpacing="0"
                              cellPadding="0"
                              border="0"
                              width="100%"
                              height="100%"
                              align="center"
                              style={{
                                width: "100%",
                                height: "100%",
                                margin: "0 auto",
                              }}
                            >
                              <tr>
                                <td
                                  align="center"
                                  valign="top"
                                  style={{
                                    textAlign: "center",
                                    paddingBottom: "24px",
                                    paddingTop: "0",
                                    verticalAlign: "top",
                                  }}
                                >
                                  {/* Icon - No Box */}
                                  <img
                                    src={images.userIcon}
                                    alt="Priority Access Icon"
                                    width={48}
                                    height={48}
                                    loading="eager"
                                    style={{
                                      width: "48px",
                                      height: "48px",
                                      maxWidth: "48px",
                                      maxHeight: "48px",
                                      display: "block",
                                      margin: "0 auto 24px auto",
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
                                  }}
                                >
                                  <h3
                                    style={{
                                      fontSize: "20px",
                                      fontWeight: "700",
                                      color: "#ffffff",
                                      margin: "0 0 12px 0",
                                      lineHeight: "1.3",
                                    }}
                                    className="mobile-subtitle"
                                  >
                                    Priority Access
                                  </h3>
                                  <p
                                    style={{
                                      fontSize: "15px",
                                      color: "#b0c4de",
                                      margin: "0",
                                      lineHeight: "1.5",
                                    }}
                                  >
                                    Get priority access on launch day.
                                  </p>
                                </td>
                              </tr>
                            </table>
                          </div>
                        </td>

                        {/* Benefit 2: Spin to Win */}
                        <td
                          className="mobile-grid-item"
                          width="33.33%"
                          valign="top"
                          align="center"
                          style={{
                            padding: "0 8px 20px 8px",
                            verticalAlign: "top",
                            textAlign: "center",
                            width: "33.33%",
                          }}
                        >
                          <div
                            className="card-wrapper"
                            style={{
                              backgroundColor: "#0a0a0a",
                              borderRadius: "24px",
                              border: "1px solid rgba(255, 255, 255, 0.1)",
                              padding: "36px 28px",
                              margin: "0 auto",
                              minHeight: "300px",
                              height: "100%",
                              overflow: "hidden",
                              width: "100%",
                              maxWidth: "100%",
                              boxSizing: "border-box",
                            }}
                          >
                            <table
                              role="presentation"
                              cellSpacing="0"
                              cellPadding="0"
                              border="0"
                              width="100%"
                              height="100%"
                              align="center"
                              style={{
                                width: "100%",
                                height: "100%",
                                margin: "0 auto",
                              }}
                            >
                              <tr>
                                <td
                                  align="center"
                                  valign="top"
                                  style={{
                                    textAlign: "center",
                                    paddingBottom: "24px",
                                    paddingTop: "0",
                                    verticalAlign: "top",
                                  }}
                                >
                                  {/* Icon - No Box */}
                                  <img
                                    src={images.coinIcon}
                                    alt="Spin to Win Icon"
                                    width={48}
                                    height={48}
                                    loading="eager"
                                    style={{
                                      width: "48px",
                                      height: "48px",
                                      maxWidth: "48px",
                                      maxHeight: "48px",
                                      display: "block",
                                      margin: "0 auto 24px auto",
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
                                  }}
                                >
                                  <h3
                                    style={{
                                      fontSize: "20px",
                                      fontWeight: "700",
                                      color: "#ffffff",
                                      margin: "0 0 12px 0",
                                      lineHeight: "1.3",
                                    }}
                                    className="mobile-subtitle"
                                  >
                                    Spin to Win
                                  </h3>
                                  <p
                                    style={{
                                      fontSize: "15px",
                                      color: "#b0c4de",
                                      margin: "0",
                                      lineHeight: "1.5",
                                    }}
                                  >
                                    Win exclusive monetary rewards.
                                  </p>
                                </td>
                              </tr>
                            </table>
                          </div>
                        </td>

                        {/* Benefit 3: Earn Coins */}
                        <td
                          className="mobile-grid-item"
                          width="33.33%"
                          valign="top"
                          align="center"
                          style={{
                            padding: "0 0 20px 8px",
                            verticalAlign: "top",
                            textAlign: "center",
                            width: "33.33%",
                          }}
                        >
                          <div
                            className="card-wrapper"
                            style={{
                              backgroundColor: "#0a0a0a",
                              borderRadius: "24px",
                              border: "1px solid rgba(255, 255, 255, 0.1)",
                              padding: "36px 28px",
                              margin: "0 auto",
                              minHeight: "300px",
                              height: "100%",
                              overflow: "hidden",
                              width: "100%",
                              maxWidth: "100%",
                              boxSizing: "border-box",
                            }}
                          >
                            <table
                              role="presentation"
                              cellSpacing="0"
                              cellPadding="0"
                              border="0"
                              width="100%"
                              height="100%"
                              align="center"
                              style={{
                                width: "100%",
                                height: "100%",
                                margin: "0 auto",
                              }}
                            >
                              <tr>
                                <td
                                  align="center"
                                  valign="top"
                                  style={{
                                    textAlign: "center",
                                    paddingBottom: "24px",
                                    paddingTop: "0",
                                    verticalAlign: "top",
                                  }}
                                >
                                  {/* Icon - No Box */}
                                  <img
                                    src={images.fileIcon}
                                    alt="Earn Coins Icon"
                                    width={48}
                                    height={48}
                                    loading="eager"
                                    style={{
                                      width: "48px",
                                      height: "48px",
                                      maxWidth: "48px",
                                      maxHeight: "48px",
                                      display: "block",
                                      margin: "0 auto 24px auto",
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
                                  }}
                                >
                                  <h3
                                    style={{
                                      fontSize: "20px",
                                      fontWeight: "700",
                                      color: "#ffffff",
                                      margin: "0 0 12px 0",
                                      lineHeight: "1.3",
                                    }}
                                    className="mobile-subtitle"
                                  >
                                    Earn Savart Coins
                                  </h3>
                                  <p
                                    style={{
                                      fontSize: "15px",
                                      color: "#b0c4de",
                                      margin: "0",
                                      lineHeight: "1.5",
                                    }}
                                  >
                                    For referrals and activity.
                                  </p>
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
                        marginTop: "60px",
                        textAlign: "center",
                      }}
                    >
                      <p
                        className="mobile-text"
                        style={{
                          fontSize: "18px",
                          color: "#b0c4de",
                          margin: "0 0 35px 0",
                          lineHeight: "1.6",
                          textAlign: "center",
                          maxWidth: "550px",
                          marginLeft: "auto",
                          marginRight: "auto",
                        }}
                      >
                        Join the waitlist and try the Spinwheel as soon as
                        you&apos;ve signed up:
                      </p>

                      {/* Premium CTA Button with Gradient */}
                      <table
                        role="presentation"
                        cellSpacing="0"
                        cellPadding="0"
                        border="0"
                        width="100%"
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
                              Join Waitlist & Spin to Win 🎁
                            </a>
                          </td>
                        </tr>
                      </table>
                    </div>

                    {/* Premium Closing */}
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
                      See you inside,
                      <br />
                      <span
                        style={{
                          color: "#76c6ff",
                          fontWeight: "600",
                          fontSize: "18px",
                        }}
                      >
                        The Savart Team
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

export default RewardsTeaserEmail;
