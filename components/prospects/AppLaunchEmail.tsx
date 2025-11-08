/* eslint-disable @next/next/no-img-element */
import React from "react";
import { getAllImageUrls } from "@/lib/email-images";

// Premium App Launch Email for Savart Gen4
// Pure black background with soft blue accents and premium Lucide-style icons

type ImageUrls = ReturnType<typeof getAllImageUrls>;

const AppLaunchEmail = (imageUrls?: ImageUrls) => {
  // Use provided URLs or get from environment
  const images = imageUrls || getAllImageUrls();
  return (
    <html>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta httpEquiv="X-UA-Compatible" content="IE=edge" />
        <meta name="x-apple-disable-message-reformatting" />
        <title>Savart Gen4 Launch - Your Future of Investing</title>
        <style>
          {`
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
              
              .card-wrapper {
                padding: 34px 26px !important;
              }
              
              /* Keep 2-column layout on tablets */
              .mobile-grid-item {
                width: 48% !important;
                display: inline-block !important;
                margin-bottom: 20px !important;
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
              h2[style*="fontSize: \"48px\""] { font-size: 30px !important; }
              
              .card-wrapper {
                padding: 30px 22px !important;
              }
              
              /* Images */
              img[width="135"] { width: 128px !important; max-width: 128px !important; }
              img[width="300"] { width: 280px !important; max-width: 280px !important; }
            }
            
            /* Base mobile styles - up to 600px */
            @media only screen and (max-width: 600px) {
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
                padding-top: 32px !important;
                padding-bottom: 32px !important;
              }
              
              /* Target sections without mobile-padding class */
              td[style*="padding"]:not(.mobile-padding) {
                padding-left: 16px !important;
                padding-right: 16px !important;
              }
              
              /* Specific section padding adjustments */
              td.mobile-padding {
                padding-top: 32px !important;
                padding-bottom: 32px !important;
                padding-left: 16px !important;
                padding-right: 16px !important;
              }
              
              /* Typography */
              .mobile-text { font-size: 16px !important; line-height: 1.6 !important; }
              .mobile-title { font-size: 28px !important; line-height: 1.3 !important; }
              .mobile-subtitle { font-size: 20px !important; line-height: 1.4 !important; }
              .hero-title { font-size: 32px !important; line-height: 1.2 !important; }
              .hero-subtitle { font-size: 28px !important; }
              
              /* Section headings */
              h2[style*="fontSize: \"36px\""] { font-size: 28px !important; }
              h2[style*="fontSize: \"48px\""] { font-size: 32px !important; }
              h3[style*="fontSize: \"24px\""] { font-size: 22px !important; }
              
              /* Paragraph and subtitle text */
              p[style*="fontSize: \"18px\""] { font-size: 16px !important; }
              
              /* Buttons - Proper spacing */
              .mobile-button { 
                display: block !important; 
                width: calc(100% - 32px) !important;
                max-width: 320px !important;
                margin: 20px auto !important; 
                text-align: center !important; 
                padding: 16px 24px !important; 
                box-sizing: border-box !important;
              }
              a[style*="padding: \"18px 40px\""] {
                padding: 16px 24px !important;
                display: block !important;
                width: calc(100% - 32px) !important;
                max-width: 320px !important;
                margin: 20px auto !important;
                box-sizing: border-box !important;
              }
              
              /* Images - Proper margins and size constraints for 4x images */
              .mobile-image { 
                width: calc(100% - 32px) !important;
                max-width: 100% !important;
                height: auto !important; 
                display: block !important;
                margin: 0 auto !important;
              }
              /* Force image sizes to prevent loading 4x resolution */
              /* Explicit dimensions prevent email clients from downloading full resolution */
              img {
                max-width: 100% !important;
                height: auto !important;
                image-rendering: -webkit-optimize-contrast;
                -ms-interpolation-mode: bicubic;
              }
              
              /* Ensure images respect their width/height attributes */
              img[width] {
                max-width: attr(width) !important;
              }
              img[width="135"] { 
                width: 135px !important;
                max-width: 135px !important;
                height: 42px !important;
                margin: 0 auto !important;
              }
              img[width="300"] { 
                width: 300px !important;
                max-width: 300px !important;
                margin: 0 auto !important;
              }
              img[width="200"] { 
                width: 200px !important;
                max-width: 200px !important;
                margin: 0 auto !important;
              }
              img[width="250"] { 
                width: 250px !important;
                max-width: 250px !important;
                margin: 0 auto !important;
              }
              img[width="150"] { 
                width: 150px !important;
                max-width: 150px !important;
                margin: 8px auto !important;
              }
              img[width="170"] { 
                width: 170px !important;
                max-width: 170px !important;
                margin: 8px auto !important;
              }
              img[width="36"] {
                width: 36px !important;
                max-width: 36px !important;
                height: 36px !important;
              }
              
              /* Grid Layouts */
              .mobile-grid { display: block !important; }
              .mobile-grid-item { 
                width: 100% !important; 
                display: block !important;
                margin-bottom: 20px !important; 
                padding: 0 !important;
                padding-left: 0 !important;
                padding-right: 0 !important;
              }
              
              /* Two Column Layouts */
              .two-column { display: block !important; }
              .two-column-item { 
                width: 100% !important; 
                display: block !important; 
                margin-bottom: 32px !important; 
                padding: 0 !important;
                padding-left: 0 !important;
                padding-right: 0 !important;
              }
              
              /* Cards - Proper spacing and fixed height */
              .card-wrapper { 
                height: 280px !important; 
                min-height: 280px !important;
                max-height: 280px !important;
                width: 100% !important;
                margin-bottom: 20px !important;
                margin-left: 0 !important;
                margin-right: 0 !important;
                box-sizing: border-box !important;
                display: table !important;
              }
              
              /* Download Badges */
              .download-badges { display: block !important; }
              .download-badges tr { display: block !important; }
              .download-badges td { 
                display: block !important; 
                width: 100% !important; 
                padding: 8px 0 !important; 
                text-align: center !important;
              }
              
              /* Inner table cells - No side padding for nested content */
              table[role="presentation"] table[role="presentation"] td {
                padding-left: 0 !important;
                padding-right: 0 !important;
              }
              
              /* Fix all width percentages - Force block display with proper spacing */
              td[width="50%"] { 
                width: 100% !important; 
                display: block !important; 
                padding-left: 0 !important;
                padding-right: 0 !important;
                margin-bottom: 20px !important;
              }
              td[width="60%"] { 
                width: 100% !important; 
                display: block !important; 
                padding-left: 0 !important;
                padding-right: 0 !important;
                margin-bottom: 32px !important;
              }
              td[width="40%"] { 
                width: 100% !important; 
                display: block !important; 
                padding-left: 0 !important;
                padding-right: 0 !important;
                margin-bottom: 32px !important;
              }
              
              /* Remove padding from grid items but keep outer padding */
              .mobile-grid-item {
                padding-left: 0 !important;
                padding-right: 0 !important;
              }
              
              /* Remove padding from two column items */
              .two-column-item {
                padding-left: 0 !important;
                padding-right: 0 !important;
              }
              
              /* Center align images on mobile */
              img.mobile-image {
                margin-left: auto !important;
                margin-right: auto !important;
              }
              
              /* Typography spacing */
              h1, h2, h3, p {
                margin-left: auto !important;
                margin-right: auto !important;
                padding-left: 0 !important;
                padding-right: 0 !important;
              }
              
              /* Fix max-width containers - Keep readable width */
              p[style*="maxWidth"] {
                max-width: calc(100% - 32px) !important;
                margin-left: auto !important;
                margin-right: auto !important;
              }
              
              /* Ensure all tables are full width */
              table[role="presentation"] {
                width: 100% !important;
                max-width: 100% !important;
              }
              
              /* Fix card spacing - Proper padding inside and fixed height */
              .card-wrapper {
                margin-left: 0 !important;
                margin-right: 0 !important;
                padding: 32px 24px !important;
                padding-left: 24px !important;
                padding-right: 24px !important;
                height: 280px !important;
                min-height: 280px !important;
                max-height: 280px !important;
              }
              
              /* Section headers spacing */
              h2 {
                margin-bottom: 32px !important;
              }
              
              /* Paragraph spacing */
              p {
                margin-bottom: 16px !important;
              }
              
              /* Center text on mobile - but respect inline styles where needed */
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
              
              h2[style*="fontSize: \"36px\""] { font-size: 25px !important; }
              h2[style*="fontSize: \"48px\""] { font-size: 29px !important; }
              
              .card-wrapper {
                padding: 30px 22px !important;
              }
              
              img[width="135"] { width: 115px !important; max-width: 115px !important; }
              img[width="300"] { width: 260px !important; max-width: 260px !important; }
            }
            
            /* Small phones - 320px to 360px */
            @media only screen and (min-width: 321px) and (max-width: 360px) {
              table[width="650"] > tbody > tr > td {
                padding-left: 12px !important;
                padding-right: 12px !important;
                padding-top: 28px !important;
                padding-bottom: 28px !important;
              }
              
              .mobile-padding { 
                padding: 28px 12px !important;
                padding-left: 12px !important;
                padding-right: 12px !important;
              }
              
              .mobile-text { font-size: 15px !important; line-height: 1.5 !important; }
              .mobile-title { font-size: 24px !important; line-height: 1.2 !important; }
              .mobile-subtitle { font-size: 18px !important; line-height: 1.3 !important; }
              .hero-title { font-size: 28px !important; }
              .hero-subtitle { font-size: 24px !important; }
              
              h2[style*="fontSize: \"36px\""] { font-size: 24px !important; }
              h2[style*="fontSize: \"48px\""] { font-size: 28px !important; }
              h3[style*="fontSize: \"24px\""] { font-size: 20px !important; }
              p[style*="fontSize: \"18px\""] { font-size: 15px !important; }
              
              .mobile-button,
              a[style*="padding: \"18px 40px\""] {
                width: calc(100% - 24px) !important;
                padding: 14px 20px !important;
                margin: 16px auto !important;
                font-size: 14px !important;
              }
              
              img[width="135"] { width: 105px !important; max-width: 105px !important; }
              img[width="300"] { width: 240px !important; max-width: 240px !important; }
              img[width="150"], img[width="170"] { width: 135px !important; max-width: 135px !important; }
              
              .card-wrapper { 
                padding: 28px 20px !important;
              }
            }
            
            /* Very small phones - below 320px */
            @media only screen and (max-width: 320px) {
              /* Container padding - Minimum */
              table[width="650"] > tbody > tr > td {
                padding-left: 10px !important;
                padding-right: 10px !important;
                padding-top: 24px !important;
                padding-bottom: 24px !important;
              }
              
              /* Section padding */
              .mobile-padding { 
                padding: 24px 10px !important;
                padding-left: 10px !important;
                padding-right: 10px !important;
              }
              
              td.mobile-padding {
                padding-top: 24px !important;
                padding-bottom: 24px !important;
                padding-left: 10px !important;
                padding-right: 10px !important;
              }
              
              /* Typography - Compact */
              .mobile-text { font-size: 14px !important; line-height: 1.4 !important; }
              .mobile-title { font-size: 22px !important; line-height: 1.2 !important; }
              .mobile-subtitle { font-size: 17px !important; line-height: 1.25 !important; }
              .hero-title { font-size: 26px !important; line-height: 1.15 !important; }
              .hero-subtitle { font-size: 22px !important; }
              
              /* Section headings */
              h2[style*="fontSize: \"36px\""] { font-size: 22px !important; }
              h2[style*="fontSize: \"48px\""] { font-size: 26px !important; }
              h3[style*="fontSize: \"24px\""] { font-size: 18px !important; }
              p[style*="fontSize: \"18px\""] { font-size: 14px !important; }
              
              /* Buttons - Compact */
              .mobile-button,
              a[style*="padding: \"18px 40px\""] {
                width: calc(100% - 20px) !important;
                max-width: 280px !important;
                padding: 12px 16px !important;
                margin: 14px auto !important;
                font-size: 13px !important;
              }
              
              /* Images - Optimized sizes */
              img[width="135"] { 
                width: 90px !important; 
                max-width: 90px !important;
                height: 28px !important;
              }
              img[width="300"] { 
                width: calc(100% - 20px) !important;
                max-width: 200px !important;
              }
              img[width="200"] { 
                width: calc(100% - 20px) !important;
                max-width: 180px !important;
              }
              img[width="250"] { 
                width: calc(100% - 20px) !important;
                max-width: 220px !important;
              }
              img[width="150"], 
              img[width="170"] { 
                width: 120px !important;
                max-width: 120px !important;
              }
              
              .card-wrapper { 
                padding: 24px 16px !important;
                height: 280px !important;
                min-height: 280px !important;
                max-height: 280px !important;
              }
              
              /* Reduce spacing further */
              h2 { margin-bottom: 24px !important; }
              p { margin-bottom: 14px !important; }
            }
            
            /* Desktop optimization - above 800px */
            @media only screen and (min-width: 801px) {
              table[width="650"] {
                max-width: 650px !important;
              }
              
              .mobile-padding {
                padding: 50px 40px !important;
              }
            }
            
            /* Landscape orientation optimization */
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
                padding: 28px 20px !important;
                height: 280px !important;
                min-height: 280px !important;
                max-height: 280px !important;
              }
              
              h2 { margin-bottom: 24px !important; }
            }
            
            /* Extra small devices - iPhone SE and similar */
            @media only screen and (max-width: 375px) {
              img[width="300"] { 
                width: calc(100% - 24px) !important;
                max-width: 280px !important;
              }
              
              img[width="250"] { 
                width: calc(100% - 24px) !important;
                max-width: 230px !important;
              }
              
              .hero-title { font-size: 27px !important; }
              .hero-subtitle { font-size: 23px !important; }
            }
          `}
        </style>
      </head>
      <body
        {...({ bgcolor: "#000000" } as any)}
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
          {...({
            bgcolor: "#000000",
          } as any)}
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
                border={0}
                width={650}
                className="container"
                style={{
                  backgroundColor: "#000000",
                  maxWidth: "650px",
                  margin: "0 auto",
                }}
              >
                {/* Header Section with Soft Blue Gradient */}
                <tr>
                  <td
                    style={{
                      background:
                        "linear-gradient(180deg, rgba(118, 198, 255, 0.08) 0%, rgba(100, 181, 246, 0.04) 50%, transparent 100%)",
                      padding: "0",
                      textAlign: "center",
                      position: "relative",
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
                          className="mobile-padding"
                          style={{
                            padding: "60px 40px 40px 40px",
                            width: "100%",
                          }}
                        >
                          {/* Logo - First */}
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

                          {/* Text Image - Second */}
                          <div
                            style={{
                              marginBottom: "30px",
                              textAlign: "center",
                            }}
                          >
                            <img
                              src={images.text}
                              alt="Savart Gen4"
                              width={300}
                              height={100}
                              loading="eager"
                              style={{
                                width: "300px",
                                height: "auto",
                                maxWidth: "300px",
                                display: "block",
                                margin: "0 auto",
                              }}
                              className="mobile-image"
                            />
                          </div>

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
                              fontStyle: "italic",
                              textAlign: "center",
                            }}
                          >
                            <span style={{ fontStyle: "normal" }}>
                              Introducing{" "}
                            </span>
                            <span style={{ fontStyle: "italic" }}>
                              Savart Gen4
                            </span>
                            <br />
                            <span
                              className="hero-subtitle"
                              style={{ fontStyle: "italic", fontSize: "48px" }}
                            >
                              Mobile Application
                            </span>
                          </h1>

                          {/* Subtitle */}
                          <p
                            className="mobile-text"
                            style={{
                              fontSize: "18px",
                              color: "#b0c4de",
                              margin: "0 0 35px 0",
                              lineHeight: "1.6",
                              maxWidth: "550px",
                              marginLeft: "auto",
                              marginRight: "auto",
                            }}
                          >
                            Savart Gen 4 is your intelligent co-pilot, designed
                            to help you understand your money, make smarter
                            decisions, and build real wealth — effortlessly.
                          </p>

                          {/* Primary CTA Button - Electric Blue */}
                          <table
                            role="presentation"
                            cellSpacing="0"
                            cellPadding="0"
                            border={0}
                            width="100%"
                          >
                            <tr>
                              <td align="center">
                                <a
                                  href="#"
                                  className="mobile-button"
                                  style={{
                                    display: "inline-block",
                                    padding: "18px 40px",
                                    backgroundColor: "#76c6ff",
                                    color: "#000000",
                                    textDecoration: "none",
                                    borderRadius: "50px",
                                    fontWeight: "700",
                                    fontSize: "16px",
                                    letterSpacing: "0.5px",
                                    textTransform: "uppercase",
                                  }}
                                >
                                  Start for Free Today
                                </a>
                              </td>
                            </tr>
                          </table>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>

                {/* App Screenshot Section - Mask group.png under button */}
                <tr>
                  <td
                    style={{
                      padding: "40px",
                      textAlign: "center",
                      backgroundColor: "#000000",
                      width: "100%",
                    }}
                    className="mobile-padding"
                  >
                    <img
                      src={images.maskGroup}
                      alt="Savart Gen4 App Preview"
                      width={200}
                      height={300}
                      loading="lazy"
                      style={{
                        width: "200px",
                        maxWidth: "200px",
                        height: "auto",
                        display: "block",
                        margin: "0 auto",
                      }}
                      className="mobile-image"
                    />
                  </td>
                </tr>

                {/* Testimonial Section - "Best way to track" with mail.png */}
                <tr>
                  <td
                    className="mobile-padding"
                    style={{
                      padding: "60px 40px",
                      backgroundColor: "#000000",
                    }}
                  >
                    <table
                      role="presentation"
                      cellSpacing="0"
                      cellPadding="0"
                      border={0}
                      width="100%"
                      className="mobile-grid"
                    >
                      <tr className="two-column">
                        {/* Left: Text */}
                        <td
                          className="two-column-item"
                          width="60%"
                          valign="middle"
                          style={{
                            padding: "0 30px 0 0",
                            verticalAlign: "middle",
                            width: "60%",
                          }}
                        >
                          <h2
                            style={{
                              fontSize: "48px",
                              fontWeight: "700",
                              color: "#ffffff",
                              margin: "0 0 20px 0",
                              lineHeight: "1.1",
                              letterSpacing: "-1px",
                            }}
                            className="mobile-title"
                          >
                            Best way to track your{" "}
                            <span
                              style={{
                                background:
                                  "linear-gradient(135deg, #76c6ff 0%, #64b5f6 100%)",
                                WebkitBackgroundClip: "text",
                                WebkitTextFillColor: "transparent",
                                backgroundClip: "text",
                              }}
                            >
                              investments!
                            </span>
                          </h2>
                        </td>

                        {/* Right: App Screenshot - mail.png */}
                        <td
                          className="two-column-item"
                          width="40%"
                          valign="middle"
                          style={{
                            padding: "0 0 0 30px",
                            verticalAlign: "middle",
                            textAlign: "center",
                            width: "40%",
                          }}
                        >
                          <img
                            src={images.mail}
                            alt="Portfolio Features"
                            width={250}
                            height={400}
                            loading="lazy"
                            style={{
                              width: "250px",
                              maxWidth: "250px",
                              height: "auto",
                              margin: "0 auto",
                            }}
                            className="mobile-image"
                          />
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>

                {/* "What do you get?" Section */}
                <tr>
                  <td
                    className="mobile-padding"
                    style={{
                      padding: "60px 40px",
                      backgroundColor: "#000000",
                    }}
                  >
                    {/* Section Header */}
                    <h2
                      style={{
                        fontSize: "36px",
                        fontWeight: "700",
                        color: "#ffffff",
                        margin: "0 0 50px 0",
                        textAlign: "center",
                        letterSpacing: "-0.5px",
                      }}
                      className="mobile-title"
                    >
                      What do you get?
                    </h2>

                    {/* Feature Grid - 2x2 with Premium Cards */}
                    <table
                      role="presentation"
                      cellSpacing="0"
                      cellPadding="0"
                      width="100%"
                      className="mobile-grid"
                    >
                      <tr className="mobile-grid">
                        {/* Feature 1: Discover Your Investment Persona */}
                        <td
                          className="mobile-grid-item"
                          width="50%"
                          valign="top"
                          style={{
                            padding: "0 10px 20px 0",
                            verticalAlign: "top",
                          }}
                        >
                          <div
                            className="card-wrapper"
                            style={{
                              backgroundColor: "#0a0a0a",
                              borderRadius: "24px",
                              border: "1px solid rgba(255, 255, 255, 0.1)",
                              padding: "36px 28px",
                              margin: "0",
                              height: "280px",
                              overflow: "hidden",
                            }}
                          >
                            <table
                              role="presentation"
                              cellSpacing="0"
                              cellPadding="0"
                              border={0}
                              width="100%"
                              height="100%"
                              style={{
                                width: "100%",
                                height: "100%",
                              }}
                            >
                              <tr>
                                <td
                                  align="center"
                                  valign="middle"
                                  style={{
                                    textAlign: "center",
                                    paddingBottom: "18px",
                                    paddingTop: "20px",
                                    verticalAlign: "middle",
                                  }}
                                >
                                  {/* Premium Icon - Centered */}
                                  <table
                                    role="presentation"
                                    cellSpacing="0"
                                    cellPadding="0"
                                    border={0}
                                    width="100%"
                                    style={{ marginBottom: "18px" }}
                                  >
                                    <tr>
                                      <td
                                        align="center"
                                        style={{ padding: "0" }}
                                      >
                                        <table
                                          role="presentation"
                                          cellSpacing="0"
                                          cellPadding="0"
                                          border={0}
                                          width={72}
                                          height={72}
                                          style={{
                                            width: "72px",
                                            height: "72px",
                                            borderRadius: "18px",
                                            background:
                                              "linear-gradient(135deg, rgba(118, 198, 255, 0.15) 0%, rgba(118, 198, 255, 0.05) 100%)",
                                            margin: "0 auto",
                                          }}
                                        >
                                          <tr>
                                            <td
                                              align="center"
                                              valign="middle"
                                              style={{
                                                padding: "0",
                                                height: "72px",
                                              }}
                                            >
                                              <img
                                                src={images.userIcon}
                                                alt="User Icon"
                                                width={36}
                                                height={36}
                                                loading="eager"
                                                style={{
                                                  width: "36px",
                                                  height: "36px",
                                                  maxWidth: "36px",
                                                  maxHeight: "36px",
                                                  display: "block",
                                                  margin: "0 auto",
                                                }}
                                              />
                                            </td>
                                          </tr>
                                        </table>
                                      </td>
                                    </tr>
                                  </table>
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
                                      fontSize: "22px",
                                      fontWeight: "700",
                                      color: "#ffffff",
                                      margin: "0 0 12px 0",
                                      lineHeight: "1.3",
                                      paddingBottom: "0",
                                    }}
                                    className="mobile-subtitle"
                                  >
                                    Discover Your Investment Persona
                                  </h3>
                                </td>
                              </tr>
                            </table>
                          </div>
                        </td>

                        {/* Feature 2: Free Portfolio Health Check */}
                        <td
                          className="mobile-grid-item"
                          width="50%"
                          valign="top"
                          style={{
                            padding: "0 0 20px 10px",
                            verticalAlign: "top",
                          }}
                        >
                          <div
                            className="card-wrapper"
                            style={{
                              backgroundColor: "#0a0a0a",
                              borderRadius: "24px",
                              border: "1px solid rgba(255, 255, 255, 0.1)",
                              padding: "36px 28px",
                              margin: "0",
                              height: "280px",
                              overflow: "hidden",
                            }}
                          >
                            <table
                              role="presentation"
                              cellSpacing="0"
                              cellPadding="0"
                              border={0}
                              width="100%"
                              height="100%"
                              style={{
                                width: "100%",
                                height: "100%",
                              }}
                            >
                              <tr>
                                <td
                                  align="center"
                                  valign="middle"
                                  style={{
                                    textAlign: "center",
                                    paddingBottom: "18px",
                                    paddingTop: "20px",
                                    verticalAlign: "middle",
                                  }}
                                >
                                  {/* Premium Icon - Centered */}
                                  <table
                                    role="presentation"
                                    cellSpacing="0"
                                    cellPadding="0"
                                    border={0}
                                    width="100%"
                                    style={{ marginBottom: "18px" }}
                                  >
                                    <tr>
                                      <td
                                        align="center"
                                        style={{ padding: "0" }}
                                      >
                                        <table
                                          role="presentation"
                                          cellSpacing="0"
                                          cellPadding="0"
                                          border={0}
                                          width={72}
                                          height={72}
                                          style={{
                                            width: "72px",
                                            height: "72px",
                                            borderRadius: "18px",
                                            background:
                                              "linear-gradient(135deg, rgba(100, 181, 246, 0.15) 0%, rgba(100, 181, 246, 0.05) 100%)",
                                            margin: "0 auto",
                                          }}
                                        >
                                          <tr>
                                            <td
                                              align="center"
                                              valign="middle"
                                              style={{
                                                padding: "0",
                                                height: "72px",
                                              }}
                                            >
                                              <img
                                                src={images.fileIcon}
                                                alt="File Icon"
                                                width={36}
                                                height={36}
                                                loading="eager"
                                                style={{
                                                  width: "36px",
                                                  height: "36px",
                                                  maxWidth: "36px",
                                                  maxHeight: "36px",
                                                  display: "block",
                                                  margin: "0 auto",
                                                }}
                                              />
                                            </td>
                                          </tr>
                                        </table>
                                      </td>
                                    </tr>
                                  </table>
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
                                      fontSize: "22px",
                                      fontWeight: "700",
                                      color: "#ffffff",
                                      margin: "0 0 12px 0",
                                      lineHeight: "1.3",
                                      paddingBottom: "0",
                                    }}
                                    className="mobile-subtitle"
                                  >
                                    Get a Free Portfolio Health Check
                                  </h3>
                                </td>
                              </tr>
                            </table>
                          </div>
                        </td>
                      </tr>

                      <tr className="mobile-grid">
                        {/* Feature 3: Earn Savart Coins */}
                        <td
                          className="mobile-grid-item"
                          width="50%"
                          valign="top"
                          style={{
                            padding: "0 10px 20px 0",
                            verticalAlign: "top",
                          }}
                        >
                          <div
                            className="card-wrapper"
                            style={{
                              backgroundColor: "#0a0a0a",
                              borderRadius: "24px",
                              border: "1px solid rgba(255, 255, 255, 0.1)",
                              padding: "36px 28px",
                              margin: "0",
                              height: "280px",
                              overflow: "hidden",
                            }}
                          >
                            <table
                              role="presentation"
                              cellSpacing="0"
                              cellPadding="0"
                              border={0}
                              width="100%"
                              height="100%"
                              style={{
                                width: "100%",
                                height: "100%",
                              }}
                            >
                              <tr>
                                <td
                                  align="center"
                                  valign="middle"
                                  style={{
                                    textAlign: "center",
                                    paddingBottom: "18px",
                                    paddingTop: "20px",
                                    verticalAlign: "middle",
                                  }}
                                >
                                  {/* Premium Icon - Centered */}
                                  <table
                                    role="presentation"
                                    cellSpacing="0"
                                    cellPadding="0"
                                    border={0}
                                    width="100%"
                                    style={{ marginBottom: "18px" }}
                                  >
                                    <tr>
                                      <td
                                        align="center"
                                        style={{ padding: "0" }}
                                      >
                                        <table
                                          role="presentation"
                                          cellSpacing="0"
                                          cellPadding="0"
                                          border={0}
                                          width={72}
                                          height={72}
                                          style={{
                                            width: "72px",
                                            height: "72px",
                                            borderRadius: "18px",
                                            background:
                                              "linear-gradient(135deg, rgba(255, 215, 0, 0.15) 0%, rgba(255, 215, 0, 0.05) 100%)",
                                            margin: "0 auto",
                                          }}
                                        >
                                          <tr>
                                            <td
                                              align="center"
                                              valign="middle"
                                              style={{
                                                padding: "0",
                                                height: "72px",
                                              }}
                                            >
                                              <img
                                                src={images.coinIcon}
                                                alt="Coin Icon"
                                                width={36}
                                                height={36}
                                                loading="eager"
                                                style={{
                                                  width: "36px",
                                                  height: "36px",
                                                  maxWidth: "36px",
                                                  maxHeight: "36px",
                                                  display: "block",
                                                  margin: "0 auto",
                                                }}
                                              />
                                            </td>
                                          </tr>
                                        </table>
                                      </td>
                                    </tr>
                                  </table>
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
                                      fontSize: "22px",
                                      fontWeight: "700",
                                      color: "#ffffff",
                                      margin: "0 0 12px 0",
                                      lineHeight: "1.3",
                                      paddingBottom: "0",
                                    }}
                                    className="mobile-subtitle"
                                  >
                                    Earn Savart Coins
                                  </h3>
                                </td>
                              </tr>
                            </table>
                          </div>
                        </td>

                        {/* Feature 4: Expert Advice */}
                        <td
                          className="mobile-grid-item"
                          width="50%"
                          valign="top"
                          style={{
                            padding: "0 0 20px 10px",
                            verticalAlign: "top",
                          }}
                        >
                          <div
                            className="card-wrapper"
                            style={{
                              backgroundColor: "#0a0a0a",
                              borderRadius: "24px",
                              border: "1px solid rgba(255, 255, 255, 0.1)",
                              padding: "36px 28px",
                              margin: "0",
                              height: "280px",
                              overflow: "hidden",
                            }}
                          >
                            <table
                              role="presentation"
                              cellSpacing="0"
                              cellPadding="0"
                              border={0}
                              width="100%"
                              height="100%"
                              style={{
                                width: "100%",
                                height: "100%",
                              }}
                            >
                              <tr>
                                <td
                                  align="center"
                                  valign="middle"
                                  style={{
                                    textAlign: "center",
                                    paddingBottom: "18px",
                                    paddingTop: "20px",
                                    verticalAlign: "middle",
                                  }}
                                >
                                  {/* Premium Icon - Centered */}
                                  <table
                                    role="presentation"
                                    cellSpacing="0"
                                    cellPadding="0"
                                    border={0}
                                    width="100%"
                                    style={{ marginBottom: "18px" }}
                                  >
                                    <tr>
                                      <td
                                        align="center"
                                        style={{ padding: "0" }}
                                      >
                                        <table
                                          role="presentation"
                                          cellSpacing="0"
                                          cellPadding="0"
                                          border={0}
                                          width={72}
                                          height={72}
                                          style={{
                                            width: "72px",
                                            height: "72px",
                                            borderRadius: "18px",
                                            background:
                                              "linear-gradient(135deg, rgba(156, 39, 176, 0.15) 0%, rgba(156, 39, 176, 0.05) 100%)",
                                            margin: "0 auto",
                                          }}
                                        >
                                          <tr>
                                            <td
                                              align="center"
                                              valign="middle"
                                              style={{
                                                padding: "0",
                                                height: "72px",
                                              }}
                                            >
                                              <img
                                                src={images.helpIcon}
                                                alt="Help Icon"
                                                width={36}
                                                height={36}
                                                loading="eager"
                                                style={{
                                                  width: "36px",
                                                  height: "36px",
                                                  maxWidth: "36px",
                                                  maxHeight: "36px",
                                                  display: "block",
                                                  margin: "0 auto",
                                                }}
                                              />
                                            </td>
                                          </tr>
                                        </table>
                                      </td>
                                    </tr>
                                  </table>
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
                                      fontSize: "22px",
                                      fontWeight: "700",
                                      color: "#ffffff",
                                      margin: "0 0 12px 0",
                                      lineHeight: "1.3",
                                      paddingBottom: "0",
                                    }}
                                    className="mobile-subtitle"
                                  >
                                    Ask for Expert Advice, On-Demand
                                  </h3>
                                </td>
                              </tr>
                            </table>
                          </div>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>

                {/* "Get 15 Days Free" Section */}
                <tr>
                  <td
                    className="mobile-padding"
                    style={{
                      padding: "60px 40px",
                      backgroundColor: "#000000",
                      textAlign: "center",
                    }}
                  >
                    <h2
                      style={{
                        fontSize: "36px",
                        fontWeight: "700",
                        color: "#ffffff",
                        margin: "0 0 20px 0",
                        letterSpacing: "-0.5px",
                      }}
                      className="mobile-title"
                    >
                      Get 15 Days Free
                    </h2>
                    <p
                      className="mobile-text"
                      style={{
                        fontSize: "18px",
                        color: "#b0c4de",
                        margin: "0 0 35px 0",
                        lineHeight: "1.6",
                        maxWidth: "500px",
                        marginLeft: "auto",
                        marginRight: "auto",
                      }}
                    >
                      To celebrate our launch, we&apos;re giving you 3 months of
                      full premium access absolutely free. This includes
                      unlimited Portfolio Reviews, all Advanced Research
                      Reports, Priority Advice Requests, and Family Account
                      Management.
                    </p>

                    {/* Primary CTA Button */}
                    <table
                      role="presentation"
                      cellSpacing="0"
                      cellPadding="0"
                      border="0"
                      width="100%"
                    >
                      <tr>
                        <td align="center">
                          <a
                            href="#"
                            className="mobile-button"
                            style={{
                              display: "inline-block",
                              padding: "18px 40px",
                              backgroundColor: "#76c6ff",
                              color: "#000000",
                              textDecoration: "none",
                              borderRadius: "50px",
                              fontWeight: "700",
                              fontSize: "16px",
                              letterSpacing: "0.5px",
                              textTransform: "uppercase",
                            }}
                          >
                            Start for Free Today
                          </a>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>

                {/* Download Badges Section */}
                <tr>
                  <td
                    className="mobile-padding"
                    style={{
                      padding: "50px 40px",
                      backgroundColor: "#000000",
                      textAlign: "center",
                    }}
                  >
                    <h3
                      style={{
                        fontSize: "24px",
                        fontWeight: "600",
                        color: "#ffffff",
                        margin: "0 0 30px 0",
                        letterSpacing: "-0.3px",
                      }}
                    >
                      Download the App
                    </h3>
                    <table
                      role="presentation"
                      cellSpacing="0"
                      cellPadding="0"
                      border="0"
                      width="100%"
                      className="download-badges"
                      style={{ maxWidth: "400px", margin: "0 auto" }}
                    >
                      <tr>
                        <td align="center" style={{ padding: "0 10px" }}>
                          <a href="#" style={{ display: "inline-block" }}>
                            <img
                              src={images.appStoreBadge}
                              alt="Download on the App Store"
                              width={150}
                              height={44}
                              loading="lazy"
                              style={{
                                width: "150px",
                                height: "44px",
                                maxWidth: "150px",
                                maxHeight: "44px",
                                display: "block",
                              }}
                            />
                          </a>
                        </td>
                        <td align="center" style={{ padding: "0 10px" }}>
                          <a href="#" style={{ display: "inline-block" }}>
                            <img
                              src={images.googlePlayBadge}
                              alt="Get it on Google Play"
                              width={170}
                              height={50}
                              loading="lazy"
                              style={{
                                width: "170px",
                                height: "50px",
                                maxWidth: "170px",
                                maxHeight: "50px",
                                display: "block",
                              }}
                            />
                          </a>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>

                {/* Footer */}
                <tr>
                  <td
                    style={{
                      padding: "50px 40px",
                      backgroundColor: "#000000",
                      textAlign: "center",
                      borderTop: "1px solid rgba(118, 198, 255, 0.1)",
                    }}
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

                    {/* Security Message */}
                    <p
                      style={{
                        margin: "0 0 20px 0",
                        fontSize: "14px",
                        color: "#8fa4c1",
                        lineHeight: "1.6",
                      }}
                    >
                      This is an important security communication from Savart.
                      Please do not ignore this message.
                    </p>

                    {/* Copyright */}
                    <p
                      style={{
                        margin: "0 0 20px 0",
                        fontSize: "12px",
                        color: "#6b7280",
                        lineHeight: "1.6",
                      }}
                    >
                      © 2025 Savart. All rights reserved.
                    </p>

                    {/* Unsubscribe */}
                    <p
                      style={{
                        margin: "0",
                        fontSize: "12px",
                        color: "#8fa4c1",
                        lineHeight: "1.6",
                      }}
                    >
                      This email was sent to help protect you from fraud.{" "}
                      <a
                        href="#"
                        style={{
                          color: "#64b5f6",
                          textDecoration: "none",
                        }}
                      >
                        Unsubscribe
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

export default AppLaunchEmail;
