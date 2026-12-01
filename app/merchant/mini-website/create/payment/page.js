"use client";

import { useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";

function PaymentRedirectContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  useEffect(() => {
    const template = searchParams.get("template") || "template1";
    router.replace(`/merchant/mini-website/payment?template=${template}`);
  }, [router, searchParams]);

  return (
    <div className="min-h-screen bg-[#f8fafc] flex items-center justify-center">
      <div className="text-center space-y-3">
        <div className="w-10 h-10 border-4 border-emerald-600 border-t-transparent rounded-full animate-spin mx-auto" />
        <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
          Redirecting to Secure Payment...
        </p>
      </div>
    </div>
  );
}

export default function CreatePaymentRedirectPage() {
  return (
    <Suspense fallback={null}>
      <PaymentRedirectContent />
    </Suspense>
  );
}
