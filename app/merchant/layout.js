"use client";

import { usePathname } from "next/navigation";
import MerchantNavbar, { MerchantNavbarContext } from "./MerchantNavbar";
import MerchantFooter from "./MerchantFooter";

export default function MerchantLayout({ children }) {
  const pathname = usePathname();
  const currentPath = (pathname || "").replace(/\/$/, "");

  const isLandingPage = currentPath === "/merchant";
  const isTemplatePage = currentPath.startsWith("/merchant/templates");
  const isMiniWebsite = currentPath.startsWith("/merchant/mini-website");

  // Pages with their own dedicated layout
  if (isLandingPage || isTemplatePage || isMiniWebsite) {
    return <>{children}</>;
  }

  return (
    <MerchantNavbarContext.Provider value={true}>
      <div className="merchant-layout min-h-screen flex flex-col justify-between">
        <MerchantNavbar isLayoutNavbar={true} />

        <main className="flex-1">
          {children}
        </main>

        <MerchantFooter />
      </div>
    </MerchantNavbarContext.Provider>
  );
}