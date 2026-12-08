"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import {
  Store,
  ArrowLeft,
  ChevronRight,
  ShieldCheck,
  CheckCircle2,
  Lock,
} from "lucide-react";

import MerchantNavbar from "../../MerchantNavbar";
import MerchantFooter from "../../MerchantFooter";
import {
  OnboardingProgressSidebar,
  PaymentMethodSelector,
  ItemizedFeeBreakdown,
  PaymentAlertNote,
  PaymentActionFooter,
  Stage1AuthorizingView,
  Stage1SuccessView,
  Stage1FailedView,
} from "./components";

import {
  getTemplateFormDefaults,
  loadTemplateDraft,
} from "../../templates/utils/templateBrandingDefaults";

const LOCK_KEY = "mini_website_form_locked";
const PAYMENT_RECORD_KEY = "mini_website_payment_record_v1";

function PaymentPageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const templateIdParam = searchParams.get("template") || "template1";
  const initialStatusParam = searchParams.get("status"); // optional direct status test

  // Data & State
  const [formData, setFormData] = useState(null);
  const [selectedTemplate, setSelectedTemplate] = useState(null);
  const [selectedMode, setSelectedMode] = useState("upi");

  // Payment lifecycle states:
  // 'PAYMENT_PENDING' | 'PAYMENT_AUTHORIZING' | 'PAYMENT_FAILED' | 'PAYMENT_SUCCESSFUL'
  const [paymentState, setPaymentState] = useState(() => {
    if (initialStatusParam === "authorizing") return "PAYMENT_AUTHORIZING";
    if (initialStatusParam === "failed") return "PAYMENT_FAILED";
    if (initialStatusParam === "success") return "PAYMENT_SUCCESSFUL";
    return "PAYMENT_PENDING";
  });

  const [transactionDetails, setTransactionDetails] = useState({
    orderRef: "ORD-2026-98142",
    requestId: "REQ-AJU-84920",
    transactionId: "TXN_884920194820",
    utrNumber: "UTR-928103847291",
    amount: "₹589.00",
    dateFormatted: "14 May 2026, 03:45 PM",
    paymentMode: "UPI Instant",
    status: "SETTLED",
  });

  // Load merchant form data and existing payment/lock status
  useEffect(() => {
    if (typeof window !== "undefined") {
      try {
        const storedTemplate = localStorage.getItem("selected_template");
        const parsedStoredTemplate = storedTemplate ? JSON.parse(storedTemplate) : null;
        if (parsedStoredTemplate) {
          setSelectedTemplate(parsedStoredTemplate);
        }

        const activeId = searchParams.get("template") || parsedStoredTemplate?.id || "template1";
        const draft = loadTemplateDraft(activeId);
        setFormData(draft || getTemplateFormDefaults(activeId));

        // If previously settled and no test override param is present
        const isLocked = localStorage.getItem(LOCK_KEY);
        const existingPayment = localStorage.getItem(PAYMENT_RECORD_KEY);
        if (isLocked === "true" && existingPayment && !initialStatusParam) {
          try {
            const parsedPayment = JSON.parse(existingPayment);
            setTransactionDetails((prev) => ({ ...prev, ...parsedPayment }));
            setPaymentState("PAYMENT_SUCCESSFUL");
          } catch (e) {}
        }
      } catch (err) {
        console.warn("Failed to load stored merchant or payment state:", err);
      }
    }
  }, [initialStatusParam]);

  // Derived merchant details
  const merchantName = formData?.businessName || "Mahalakshmi Chambers";
  const category = formData?.businessCategory || "Retail";
  const productsCount = (formData?.products || []).length || 18;
  const subdomain =
    formData?.domainType === "custom" && formData?.customDomain
      ? formData.customDomain
      : `ajubaju.co.in/${formData?.subdomain || "mahalakshmi"}`;
  const vpa = formData?.whatsappNumber
    ? `${formData.whatsappNumber.replace(/[^0-9]/g, "")}@okaxis`
    : "mahalakshmi@okaxis";
  const isOwnDomain = formData?.domainType === "custom";

  // Navigation: Back to Preview
  const handleBackToPreview = () => {
    router.push(
      `/merchant/mini-website/preview?template=${selectedTemplate?.id || templateIdParam}`
    );
  };

  // Idempotent payment processing handler: Starts authorization
  const handlePay = () => {
    setPaymentState("PAYMENT_AUTHORIZING");
  };

  // Webhook settlement simulation
  const handleSimulateSuccess = () => {
    const settled = {
      orderRef: "ORD-2026-98142",
      requestId: "REQ-AJU-84920",
      transactionId: "TXN_884920194820",
      utrNumber: "UTR-928103847291",
      amount: "₹589.00",
      dateFormatted: new Date().toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      }),
      paymentMode:
        selectedMode === "upi"
          ? "UPI Instant"
          : selectedMode === "card"
          ? "Credit / Debit Card"
          : "Net Banking",
      status: "SETTLED",
    };

    if (typeof window !== "undefined") {
      try {
        localStorage.setItem(LOCK_KEY, "true");
        localStorage.setItem(PAYMENT_RECORD_KEY, JSON.stringify(settled));
      } catch (e) {}
    }

    setTransactionDetails(settled);
    setPaymentState("PAYMENT_SUCCESSFUL");
  };

  const handleSimulateFail = () => {
    setPaymentState("PAYMENT_FAILED");
  };

  const handleRetry = () => {
    setPaymentState("PAYMENT_AUTHORIZING");
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] text-gray-900 font-sans flex flex-col justify-between selection:bg-[#0e623b] selection:text-white">
      {/* 1. Global Merchant Navigation */}
      <MerchantNavbar isLayoutNavbar={false} />

      {/* 2. Top Header & Breadcrumbs (for initial pending state) */}
      {paymentState === "PAYMENT_PENDING" && (
        <div className="w-full bg-white border-b border-gray-200/90 shadow-2xs">
          <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            {/* Breadcrumbs */}
            <div className="flex items-center gap-2 text-xs text-gray-500 font-medium overflow-x-auto whitespace-nowrap">
              <div className="flex items-center gap-1.5 text-gray-700">
                <Store size={15} className="text-[#0e623b]" />
                <Link
                  href="/merchant/mini-website"
                  className="hover:text-gray-900 transition-colors"
                >
                  Mini Website
                </Link>
              </div>
              <span className="text-gray-300">/</span>
              <Link
                href={`/merchant/mini-website/create?step=6&template=${selectedTemplate?.id || templateIdParam}`}
                className="hover:text-gray-900 transition-colors"
              >
                Create Website
              </Link>
              <span className="text-gray-300">/</span>
              <span className="text-emerald-800 font-semibold">
                Processing Fee Payment
              </span>
            </div>

            {/* Workflow ID Badge */}
            <div className="self-start sm:self-auto inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 border border-slate-200 text-xs font-semibold text-slate-700 shadow-2xs">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              <span>Merchant Workflow ID: AJU-TXN-84920</span>
            </div>
          </div>
        </div>
      )}

      {/* 3. Main Workspace */}
      <main className="flex-1 max-w-[1360px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {paymentState === "PAYMENT_AUTHORIZING" ? (
          // ================= SCREEN 1: VERIFYING BANK AUTHORIZATION =================
          <Stage1AuthorizingView
            merchantName={merchantName}
            category={category}
            subdomain={subdomain}
            vpa={vpa}
            orderRef={transactionDetails.orderRef}
            amountFormatted="₹589"
            onRefresh={handleSimulateSuccess}
            onSimulateSuccess={handleSimulateSuccess}
            onSimulateFail={handleSimulateFail}
          />
        ) : paymentState === "PAYMENT_SUCCESSFUL" ? (
          // ================= SCREEN 2: WEBSITE REQUEST SUBMITTED & QUEUE #04 =================
          <Stage1SuccessView
            requestId={transactionDetails.requestId}
            transactionId={transactionDetails.transactionId}
            dateFormatted={transactionDetails.dateFormatted}
            invoiceNumber="INV-2026-9021"
            queuePosition="#04"
            onTrackProgress={() =>
              router.push(
                `/merchant/mini-website/status?template=${selectedTemplate?.id || templateIdParam}`
              )
            }
          />
        ) : paymentState === "PAYMENT_FAILED" ? (
          // ================= SCREEN 3: TIMEOUT & FAILED RETRY =================
          <Stage1FailedView
            orderRef={transactionDetails.orderRef}
            subdomain={subdomain}
            merchantName={merchantName}
            category={category}
            amountFormatted="₹589"
            onRetry={handleRetry}
            onSelectAnotherMode={() => setPaymentState("PAYMENT_PENDING")}
            onBack={handleBackToPreview}
          />
        ) : (
          // ================= INITIAL MODE SELECTION (READY_FOR_PAYMENT) =================
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Column: Onboarding Progress Sidebar (4 Cols) */}
            <div className="lg:col-span-4 lg:sticky lg:top-6">
              <OnboardingProgressSidebar
                merchantName={merchantName}
                category={category}
                productsCount={productsCount}
                subdomain={subdomain}
                vpa={vpa}
                amountFormatted="₹589.00"
              />
            </div>

            {/* Right Column: Payment Form, Itemized Breakdown & Actions (8 Cols) */}
            <div className="lg:col-span-8 space-y-6">
              {/* Payment Method Selector */}
              <PaymentMethodSelector
                selectedMode={selectedMode}
                onChangeMode={setSelectedMode}
                amountFormatted="₹589.00"
                vpa={vpa}
                merchantName={merchantName}
              />

              {/* Itemized Fee Breakdown Card */}
              <ItemizedFeeBreakdown
                setupFee={499.0}
                gstAmount={90.0}
                totalAmount={589.0}
              />

              {/* Commercial License Notice Note */}
              <PaymentAlertNote
                templateFee={1999}
                templateGst={595}
                templateTotal={2594}
              />

              {/* Action Buttons & Regulatory Trust Badges */}
              <PaymentActionFooter
                amountFormatted="₹589.00"
                onBack={handleBackToPreview}
                onPay={handlePay}
                isProcessing={false}
              />
            </div>
          </div>
        )}
      </main>

      {/* 4. Global Merchant Footer */}
      <MerchantFooter />
    </div>
  );
}

export default function MerchantPaymentPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#f8fafc] flex items-center justify-center">
          <div className="text-center space-y-3">
            <div className="w-10 h-10 border-4 border-emerald-600 border-t-transparent rounded-full animate-spin mx-auto" />
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
              Loading Secure Checkout...
            </p>
          </div>
        </div>
      }
    >
      <PaymentPageContent />
    </Suspense>
  );
}
