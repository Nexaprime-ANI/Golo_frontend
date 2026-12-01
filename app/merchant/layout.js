"use client";

import { usePathname } from "next/navigation";
import MerchantFooter from "./MerchantFooter";

export default function MerchantLayout({ children }) {
  const pathname = usePathname();
  const currentPath = (pathname || "").replace(/\/$/, "");
  const isLandingPage = currentPath === "/merchant";
  const isTemplatePage = currentPath.startsWith("/merchant/templates");
  const isMiniWebsite = currentPath.startsWith("/merchant/mini-website");

  // Landing page, template previews, and mini-website pages handle their own chrome
  if (isLandingPage || isTemplatePage || isMiniWebsite) {
    return <>{children}</>;
  }

  return (
    <div className="merchant-layout">
      <style>{`
        .merchant-layout > div > footer {
          display: none;
        }
      `}</style>
      {children}
      <MerchantFooter />
    </div>
  );
}
