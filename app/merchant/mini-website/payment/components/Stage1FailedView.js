"use client";

import React, { useState, useEffect } from "react";
import {
  ArrowLeft,
  AlertTriangle,
  RefreshCw,
  CreditCard,
  MessageCircle,
  ShieldCheck,
  Clock,
  CheckCircle2,
  Headphones,
  Lock,
  QrCode,
  Building2,
} from "lucide-react";

/**
 * Stage1FailedView Component
 * Wireframe exact fidelity for media_1795334842534_942fc61d.png
 * Gateway timeout & payment failure screen with domain reservation hold,
 * troubleshooting tips, and payment rail switcher.
 */
export default function Stage1FailedView({
  orderRef = "ORD-2026-98142",
  subdomain = "mahalakshmi.ajubaju.com",
  merchantName = "Mahalakshmi Silks & Sarees",
  category = "Retail Fashion & Handloom",
  amountFormatted = "₹824",
  onRetry,
  onSelectAnotherMode,
  onBack,
}) {
  const [hoursRemaining, setHoursRemaining] = useState(47);
  const [minutesRemaining, setMinutesRemaining] = useState(59);
  const [secondsRemaining, setSecondsRemaining] = useState(11);
  const [selectedRail, setSelectedRail] = useState("upi");

  // Timer countdown
  useEffect(() => {
    const timer = setInterval(() => {
      setSecondsRemaining((prev) => {
        if (prev > 0) return prev - 1;
        setMinutesRemaining((m) => (m > 0 ? m - 1 : 59));
        return 59;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatDigits = (n) => (n < 10 ? `0${n}` : `${n}`);

  return (
    <div className="w-full space-y-6">
      {/* Top Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-2 border-b border-gray-100">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onBack}
            className="p-1.5 rounded-lg border border-gray-200 hover:bg-gray-50 text-gray-600 transition-colors cursor-pointer"
            title="Go back"
          >
            <ArrowLeft size={16} />
          </button>
          <div>
            <p className="text-[11px] font-bold text-orange-600 uppercase tracking-wider">
              CHECKOUT PIPELINE · Step 4 of 4: Settlement
            </p>
            <h2 className="text-sm sm:text-base font-bold text-gray-900">
              Merchant Store Setup • Reference #{orderRef}
            </h2>
          </div>
        </div>

        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-50 border border-red-200 text-xs font-semibold text-red-700">
          <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
          <span>Gateway Timeout</span>
        </div>
      </div>

      {/* Red Alert Banner */}
      <div className="bg-red-50 border border-red-200 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-red-900">
        <div className="flex items-start gap-3">
          <div className="w-8 h-8 rounded-full bg-red-100 text-red-600 flex items-center justify-center shrink-0 mt-0.5">
            <AlertTriangle size={18} className="stroke-[2.5]" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-bold text-sm text-red-950">
                Transaction Status: Failed (Code: PG_AUTH_TIMEOUT)
              </span>
              <span className="bg-red-200 text-red-900 text-[10px] font-mono font-bold px-2 py-0.5 rounded">
                HTTP 504 GATEWAY_TIMEOUT
              </span>
            </div>
            <p className="text-xs text-red-700 mt-0.5">
              Payment gateway timed out awaiting response from your issuing bank's authorization server.
            </p>
          </div>
        </div>

        <span className="text-[11px] font-medium text-red-500 shrink-0 self-start sm:self-auto">
          Attempted: Just now
        </span>
      </div>

      {/* Main 2-Column Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column (7 Cols) */}
        <div className="lg:col-span-7 space-y-5">
          <div className="bg-white rounded-2xl border border-gray-200/90 shadow-2xs p-6 space-y-5">
            <div>
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-red-700 bg-red-50 px-2 py-0.5 rounded border border-red-200">
                ACTION REQUIRED
              </span>
              <h3 className="text-xl font-bold text-gray-900 mt-2">
                Payment Unsuccessful for Website Request Processing
              </h3>
              <p className="text-xs text-gray-600 mt-1 leading-relaxed">
                The processing fee payment of {amountFormatted} could not be completed. Your website request is paused until processing fee settlement.
              </p>
            </div>

            {/* Failure Reason Box */}
            <div className="bg-gray-50 rounded-xl p-3.5 border border-gray-200 space-y-1 text-xs">
              <div className="flex items-center justify-between">
                <span className="font-bold text-gray-500 uppercase text-[10px]">
                  FAILURE REASON
                </span>
                <span className="font-mono text-[10px] font-bold text-red-700 bg-red-50 px-1.5 py-0.5 rounded">
                  PG_AUTH_TIMEOUT
                </span>
              </div>
              <p className="text-gray-700 leading-relaxed pt-1">
                <strong className="text-gray-900">Bank Server Unresponsive (PG_AUTH_TIMEOUT):</strong> The customer's bank did not approve the debit session within the 120-second timeout window. No funds have been debited.
              </p>
            </div>

            {/* Subdomain Reservation Card */}
            <div className="bg-[#f8fafc] rounded-xl p-4 border border-gray-200 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                  SUBDOMAIN RESERVATION
                </span>
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                  <CheckCircle2 size={12} />
                  Domain Hold Active
                </span>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <span className="text-base sm:text-lg font-bold text-emerald-800 font-mono">
                  {subdomain}
                </span>

                <div className="bg-white px-3 py-1.5 rounded-lg border border-gray-200 shadow-2xs flex items-center gap-2">
                  <Clock size={14} className="text-orange-500" />
                  <div>
                    <span className="text-sm font-mono font-bold text-gray-900">
                      {formatDigits(hoursRemaining)}:{formatDigits(minutesRemaining)}:{formatDigits(secondsRemaining)}
                    </span>
                    <span className="text-[9px] text-gray-400 block -mt-1">Time remaining</span>
                  </div>
                </div>
              </div>

              <p className="text-[11px] text-gray-500">
                Held safely for 48 hours. Auto-releases if payment remains unsettled.
              </p>
            </div>

            {/* Action Buttons */}
            <div className="space-y-2.5 pt-2">
              <button
                type="button"
                onClick={onRetry}
                className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl bg-[#0e623b] hover:bg-[#0a482b] text-white text-sm font-bold shadow-sm transition-all cursor-pointer"
              >
                <RefreshCw size={16} />
                <span>Retry Processing Fee Payment ({amountFormatted})</span>
              </button>

              <button
                type="button"
                onClick={onSelectAnotherMode}
                className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl border border-gray-300 bg-white hover:bg-gray-50 text-gray-700 text-xs sm:text-sm font-semibold transition-colors cursor-pointer shadow-2xs"
              >
                <CreditCard size={15} />
                <span>Select Another Payment Mode</span>
              </button>

              <a
                href="https://wa.me/919876543210"
                target="_blank"
                rel="noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 text-xs font-semibold transition-colors border border-emerald-200 cursor-pointer"
              >
                <MessageCircle size={15} />
                <span>Contact Support via WhatsApp</span>
              </a>
            </div>

            {/* Zero Data Loss Guarantee */}
            <div className="bg-emerald-50/70 border border-emerald-200/80 rounded-xl p-3 flex items-start gap-2.5 text-xs text-emerald-950">
              <ShieldCheck size={16} className="text-emerald-700 shrink-0 mt-0.5" />
              <p className="leading-relaxed text-[11px]">
                <strong className="text-emerald-900">Zero Data Loss Guarantee:</strong> Your catalog and store setup are securely saved. You will not lose configured inventory or store designs.
              </p>
            </div>
          </div>
        </div>

        {/* Right Column: Order Settlement Summary & Troubleshooting (5 Cols) */}
        <div className="lg:col-span-5 space-y-4">
          {/* Order Settlement Summary Card */}
          <div className="bg-white rounded-2xl border border-gray-200/90 shadow-2xs p-5 space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-gray-100">
              <h4 className="text-xs font-bold text-gray-500 uppercase tracking-wider">
                Order Settlement Summary
              </h4>
              <span className="font-mono text-[10px] font-bold text-gray-700 bg-gray-100 px-2 py-0.5 rounded">
                #{orderRef}
              </span>
            </div>

            <div className="space-y-2 text-xs">
              <div className="flex justify-between text-gray-600">
                <span>Website Request Setup</span>
                <span className="font-semibold text-gray-900">₹500.00</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Domain Allocation &amp; SSL (1 yr)</span>
                <span className="font-semibold text-gray-900">₹198.31</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Catalog Cloud Hosting</span>
                <span className="font-semibold text-emerald-700">₹0.00 (Free)</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>GST (18% Integrated)</span>
                <span className="font-semibold text-gray-900">₹125.69</span>
              </div>
            </div>

            <div className="border-t border-gray-200 pt-3 flex items-baseline justify-between">
              <div>
                <span className="text-xs font-bold text-gray-900">Total Payable</span>
                <p className="text-[10px] text-gray-400">All taxes included</p>
              </div>
              <span className="text-2xl font-extrabold text-gray-950">{amountFormatted}</span>
            </div>

            {/* Store Profile Details */}
            <div className="bg-gray-50 rounded-xl p-3 border border-gray-100 space-y-1.5 text-[11px]">
              <p className="font-bold text-gray-500 uppercase text-[10px]">
                Store Profile Details
              </p>
              <div className="flex justify-between text-gray-600">
                <span>Merchant:</span>
                <span className="font-semibold text-gray-900">{merchantName}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Category:</span>
                <span className="text-gray-800">{category}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Live URL:</span>
                <span className="font-mono text-emerald-800 font-semibold">{subdomain}</span>
              </div>
            </div>
          </div>

          {/* Troubleshooting Tips Card */}
          <div className="bg-white rounded-2xl border border-gray-200/90 shadow-2xs p-5 space-y-3">
            <h4 className="text-xs font-bold text-gray-900 flex items-center gap-1.5">
              <span>💡</span> Troubleshooting Tips
            </h4>

            <div className="space-y-2.5 text-xs text-gray-600">
              <div className="flex items-start gap-2">
                <span className="w-4 h-4 rounded-full bg-blue-100 text-blue-800 font-bold flex items-center justify-center text-[10px] shrink-0 mt-0.5">
                  1
                </span>
                <p className="text-[11px]">
                  Check if your mobile banking app or UPI app has pending mandates or requires biometric confirmation.
                </p>
              </div>

              <div className="flex items-start gap-2">
                <span className="w-4 h-4 rounded-full bg-blue-100 text-blue-800 font-bold flex items-center justify-center text-[10px] shrink-0 mt-0.5">
                  2
                </span>
                <p className="text-[11px]">
                  UPI limits on your bank may reject transactions past daily velocity. Switching to Debit/Credit card bypasses this limitation.
                </p>
              </div>

              <div className="flex items-start gap-2">
                <span className="w-4 h-4 rounded-full bg-blue-100 text-blue-800 font-bold flex items-center justify-center text-[10px] shrink-0 mt-0.5">
                  3
                </span>
                <p className="text-[11px]">
                  If money was debited from your bank account, your bank will auto-refund within 2-4 business days.
                </p>
              </div>
            </div>

            <div className="pt-2">
              <div className="bg-gray-50 rounded-xl p-3 border border-gray-200 flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <Headphones size={15} className="text-gray-500" />
                  <span className="font-bold text-gray-900">Merchant Desk: 1800-425-GOLO</span>
                </div>
                <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">
                  24/7 Available
                </span>
              </div>
            </div>
          </div>

          {/* Security Assurance Badges */}
          <div className="grid grid-cols-2 gap-3 text-[11px] text-gray-500 font-medium">
            <div className="bg-white p-3 rounded-xl border border-gray-200 shadow-2xs flex items-center gap-2">
              <ShieldCheck size={16} className="text-gray-400" />
              <span>PCI-DSS L1 Compliant</span>
            </div>
            <div className="bg-white p-3 rounded-xl border border-gray-200 shadow-2xs flex items-center gap-2">
              <Lock size={15} className="text-gray-400" />
              <span>256-bit AES Bank Grade</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Switch Payment Rail Section */}
      <div className="bg-white rounded-2xl border border-gray-200/90 shadow-2xs p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h4 className="text-sm font-bold text-gray-900">Switch Payment Rail</h4>
          <span className="text-xs text-gray-400 font-medium">Instant confirmation available</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {/* Option 1: UPI Auto / QR */}
          <div
            onClick={() => setSelectedRail("upi")}
            className={`p-4 rounded-xl border-2 transition-all cursor-pointer space-y-2 ${
              selectedRail === "upi"
                ? "border-[#0e623b] bg-emerald-50/30 shadow-2xs"
                : "border-gray-200 hover:border-gray-300 bg-white"
            }`}
          >
            <div className="flex items-center justify-between">
              <div className="w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center">
                <QrCode size={18} className="text-gray-700" />
              </div>
              <div className={`w-4 h-4 rounded-full border-2 ${selectedRail === "upi" ? "border-[#0e623b] bg-[#0e623b]" : "border-gray-300"}`} />
            </div>
            <div>
              <p className="font-bold text-xs text-gray-900">UPI Auto / QR</p>
              <p className="text-[11px] text-gray-400">GooglePay, PhonePe, Paytm</p>
            </div>
            <span className="inline-block bg-emerald-50 text-[#0e623b] text-[9px] font-extrabold px-1.5 py-0.2 rounded uppercase">
              RECOMMENDED
            </span>
          </div>

          {/* Option 2: Cards */}
          <div
            onClick={() => setSelectedRail("card")}
            className={`p-4 rounded-xl border-2 transition-all cursor-pointer space-y-2 ${
              selectedRail === "card"
                ? "border-[#0e623b] bg-emerald-50/30 shadow-2xs"
                : "border-gray-200 hover:border-gray-300 bg-white"
            }`}
          >
            <div className="flex items-center justify-between">
              <div className="w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center">
                <CreditCard size={18} className="text-gray-700" />
              </div>
              <div className={`w-4 h-4 rounded-full border-2 ${selectedRail === "card" ? "border-[#0e623b] bg-[#0e623b]" : "border-gray-300"}`} />
            </div>
            <div>
              <p className="font-bold text-xs text-gray-900">Cards</p>
              <p className="text-[11px] text-gray-400">Visa, Mastercard, RuPay</p>
            </div>
            <span className="inline-block bg-blue-50 text-blue-700 text-[9px] font-extrabold px-1.5 py-0.2 rounded uppercase">
              3D SECURE 2.0
            </span>
          </div>

          {/* Option 3: Net Banking */}
          <div
            onClick={() => setSelectedRail("netbanking")}
            className={`p-4 rounded-xl border-2 transition-all cursor-pointer space-y-2 ${
              selectedRail === "netbanking"
                ? "border-[#0e623b] bg-emerald-50/30 shadow-2xs"
                : "border-gray-200 hover:border-gray-300 bg-white"
            }`}
          >
            <div className="flex items-center justify-between">
              <div className="w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center">
                <Building2 size={18} className="text-gray-700" />
              </div>
              <div className={`w-4 h-4 rounded-full border-2 ${selectedRail === "netbanking" ? "border-[#0e623b] bg-[#0e623b]" : "border-gray-300"}`} />
            </div>
            <div>
              <p className="font-bold text-xs text-gray-900">Net Banking</p>
              <p className="text-[11px] text-gray-400">50+ Major Indian Banks</p>
            </div>
            <span className="inline-block bg-gray-100 text-gray-700 text-[9px] font-extrabold px-1.5 py-0.2 rounded uppercase">
              DIRECT DEBIT
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
