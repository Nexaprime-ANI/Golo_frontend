"use client";

import React, { useState, useEffect, useRef } from "react";
import { createPortal } from "react-dom";

/**
 * MobileViewportIframe Component
 * Renders template content inside a real 375px/390px iframe viewport using React Portal.
 * This guarantees Tailwind responsive media queries (sm:, md:, lg:) accurately evaluate
 * to mobile (<640px), stacking multi-column grids, preventing horizontal clipping,
 * and enabling native mobile viewport rendering without altering template source files.
 */
export default function MobileViewportIframe({
  children,
  className = "",
  style = {},
}) {
  const iframeRef = useRef(null);
  const [mountNode, setMountNode] = useState(null);

  useEffect(() => {
    const iframe = iframeRef.current;
    if (!iframe) return;

    const setupIframe = () => {
      try {
        const doc = iframe.contentDocument || iframe.contentWindow?.document;
        if (!doc) return;

        // 1. Set Viewport Meta
        let meta = doc.querySelector("meta[name='viewport']");
        if (!meta) {
          meta = doc.createElement("meta");
          meta.name = "viewport";
          meta.content = "width=device-width, initial-scale=1.0, maximum-scale=1.0";
          doc.head.appendChild(meta);
        }

        // 2. Clone all parent styles, links, and fonts into iframe head
        const copyStyles = () => {
          // Remove previously copied dynamic styles to avoid duplicates
          const existing = doc.head.querySelectorAll("[data-preview-style='true']");
          existing.forEach((el) => el.remove());

          const parentHeadElements = document.head.querySelectorAll(
            "style, link[rel='stylesheet'], link[rel='preconnect'], link[href*='fonts']"
          );

          parentHeadElements.forEach((el) => {
            const clone = el.cloneNode(true);
            clone.setAttribute("data-preview-style", "true");
            doc.head.appendChild(clone);
          });
        };

        copyStyles();

        // 3. Inject CSS containment reset to prevent any horizontal overflow
        let resetStyle = doc.getElementById("mobile-preview-reset-styles");
        if (!resetStyle) {
          resetStyle = doc.createElement("style");
          resetStyle.id = "mobile-preview-reset-styles";
          resetStyle.textContent = `
            html {
              width: 100% !important;
              max-width: 100% !important;
              overflow-x: hidden !important;
              -webkit-text-size-adjust: 100% !important;
              margin: 0 !important;
              padding: 0 !important;
            }
            body {
              margin: 0 !important;
              padding: 0 !important;
              width: 100% !important;
              max-width: 100% !important;
              min-height: 100% !important;
              overflow-x: hidden !important;
              overflow-y: auto !important;
              background-color: #ffffff !important;
              font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif !important;
              -webkit-font-smoothing: antialiased !important;
              scrollbar-width: none !important;
              -ms-overflow-style: none !important;
              box-sizing: border-box !important;
            }
            body::-webkit-scrollbar {
              display: none !important;
              width: 0 !important;
              height: 0 !important;
            }
            *, *::before, *::after {
              box-sizing: border-box !important;
              word-break: break-word !important;
              overflow-wrap: break-word !important;
            }
            svg, video, canvas {
              max-width: 100% !important;
              height: auto !important;
            }
            img {
              max-width: 100% !important;
            }
            img:not([class*="h-"]):not(.object-cover):not(.object-contain) {
              height: auto !important;
            }
          `;
          doc.head.appendChild(resetStyle);
        }

        // 4. Watch for parent dynamic styles (Next.js CSS chunks / HMR)
        const observer = new MutationObserver(() => {
          copyStyles();
        });
        observer.observe(document.head, { childList: true, subtree: true });

        // Set mount target for React Portal
        setMountNode(doc.body);

        return () => {
          observer.disconnect();
        };
      } catch (err) {
        console.warn("Could not initialize mobile preview iframe:", err);
      }
    };

    // If iframe is already ready, setup immediately; otherwise wait for onLoad
    if (iframe.contentDocument?.readyState === "complete" || iframe.contentDocument?.body) {
      setupIframe();
    }

    iframe.addEventListener("load", setupIframe);
    return () => {
      iframe.removeEventListener("load", setupIframe);
    };
  }, []);

  return (
    <div
      className={`relative w-full h-full overflow-hidden bg-white select-none ${className}`}
      style={style}
    >
      <iframe
        ref={iframeRef}
        title="Mobile Viewport Preview"
        className="w-full h-full border-0 block overflow-x-hidden overflow-y-auto"
        style={{
          width: "100%",
          height: "100%",
          border: "none",
          display: "block",
          overflowX: "hidden",
        }}
      />
      {mountNode && createPortal(children, mountNode)}
    </div>
  );
}
