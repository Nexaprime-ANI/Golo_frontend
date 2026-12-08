"use client";

import React, { useState } from "react";
import {
  ShieldCheck,
  Check,
  Building2,
  CreditCard,
  QrCode,
  Smartphone,
  ChevronDown,
} from "lucide-react";
import DynamicQRCode from "./DynamicQRCode";

/**
 * PaymentMethodSelector Component
 * Supports UPI Instant, Credit/Debit Card, and Net Banking with full state management.
 */
export default function PaymentMethodSelector({
  selectedMode = "upi",
  onChangeMode,
  amountFormatted = "₹589.00",
  vpa = "mahalakshmi.retail@oksbi",
  merchantName = "Mahalakshmi Commercials",
  className = "",
}) {
  const [upiIdInput, setUpiIdInput] = useState(vpa);
  const [isUpiVerified, setIsUpiVerified] = useState(true);
  const [isVerifying, setIsVerifying] = useState(false);

  // Card form state
  const [cardNumber, setCardNumber] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCvv, setCardCvv] = useState("");
  const [cardName, setCardName] = useState("");

  // Net banking state
  const [selectedBank, setSelectedBank] = useState("SBI");

  const handleVerifyUpi = () => {
    if (!upiIdInput.trim()) return;
    setIsVerifying(true);
    setTimeout(() => {
      setIsVerifying(false);
      setIsUpiVerified(true);
    }, 600);
  };

  return (
    <div className={`space-y-4 ${className}`}>
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-1">
        <div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-gray-900 tracking-tight">
            Select Payment Mode
          </h1>
          <p className="text-xs text-gray-500 mt-0.5">
            Pay initial processing fee of {amountFormatted} to activate merchant storefront
          </p>
        </div>

        <span className="self-start sm:self-auto inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-800 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full shadow-2xs">
          <ShieldCheck size={14} className="text-emerald-700 stroke-[2.5]" />
          <span>100% Real-time Clearance</span>
        </span>
      </div>

      {/* ================= OPTION 1: UPI INSTANT ================= */}
      <div
        className={`rounded-2xl transition-all duration-200 overflow-hidden ${
          selectedMode === "upi"
            ? "border-2 border-[#0e623b] bg-white shadow-xs"
            : "border border-gray-200/90 bg-white hover:border-gray-300 cursor-pointer"
        }`}
        onClick={() => onChangeMode && onChangeMode("upi")}
      >
        {/* Accordion / Radio Header */}
        <div className="p-4 sm:p-5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div
              className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors ${
                selectedMode === "upi"
                  ? "border-[#0e623b]"
                  : "border-gray-300 bg-white"
              }`}
            >
              {selectedMode === "upi" && (
                <div className="w-2.5 h-2.5 rounded-full bg-[#0e623b]" />
              )}
            </div>

            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-bold text-sm sm:text-base text-gray-900">
                  UPI Instant
                </h3>
                <span className="bg-emerald-50 text-[#0e623b] text-[10px] font-extrabold px-2 py-0.5 rounded uppercase tracking-wider border border-emerald-100">
                  RECOMMENDED
                </span>
              </div>
              <p className="text-[11px] text-gray-500 mt-0.5">
                Google Pay, PhonePe, Paytm, BHIM & Any Banking UPI
              </p>
            </div>
          </div>

          {/* Payment Partner Logos */}
          <div className="flex items-center gap-1.5 shrink-0">
            <span className="border border-gray-200 px-2 py-0.5 rounded text-[10px] font-bold text-gray-700 bg-gray-50">
              GPay
            </span>
            <span className="border border-gray-200 px-2 py-0.5 rounded text-[10px] font-bold text-gray-700 bg-gray-50">
              PhonePe
            </span>
            <span className="border border-gray-200 px-2 py-0.5 rounded text-[10px] font-bold text-gray-700 bg-gray-50">
              Paytm
            </span>
          </div>
        </div>

        {/* Expanded Content for UPI Instant */}
        {selectedMode === "upi" && (
          <div
            className="border-t border-gray-100 p-4 sm:p-6 bg-white grid grid-cols-1 md:grid-cols-12 gap-6 items-center"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Left: Pay with Virtual UPI ID */}
            <div className="md:col-span-6 space-y-4 md:border-r md:border-gray-100 md:pr-6">
              <div className="flex items-center gap-1.5 text-xs font-bold text-gray-800">
                <span>@ Pay with Virtual UPI ID</span>
              </div>

              {/* UPI ID Input + Verify Button */}
              <div className="space-y-2">
                <div className="flex items-center rounded-xl border border-gray-300 focus-within:border-[#0e623b] focus-within:ring-1 focus-within:ring-[#0e623b] overflow-hidden bg-white shadow-2xs">
                  <input
                    type="text"
                    value={upiIdInput}
                    onChange={(e) => {
                      setUpiIdInput(e.target.value);
                      setIsUpiVerified(false);
                    }}
                    placeholder="username@bank"
                    className="flex-1 px-3.5 py-2.5 text-xs font-medium text-gray-900 placeholder-gray-400 focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={handleVerifyUpi}
                    disabled={isVerifying}
                    className="bg-[#0e623b] hover:bg-[#0c5332] text-white text-xs font-bold px-4 py-2.5 transition-colors cursor-pointer shrink-0 disabled:opacity-60"
                  >
                    {isVerifying ? "Verifying..." : "Verify"}
                  </button>
                </div>

                {isUpiVerified && (
                  <div className="flex items-center gap-1.5 text-[11px] text-emerald-700 font-semibold pt-0.5">
                    <Check size={13} className="stroke-[3] text-emerald-600" />
                    <span>Verified: {merchantName} (SBI)</span>
                  </div>
                )}
              </div>

              {/* Approval window text */}
              <div className="flex items-center justify-between text-[11px] text-gray-400 pt-3 border-t border-gray-100">
                <span>Approval window:</span>
                <span className="font-semibold text-gray-700">5 mins on phone app</span>
              </div>
            </div>

            {/* Right: Scan Dynamic QR */}
            <div className="md:col-span-6 flex flex-col items-center justify-center space-y-2">
              <div className="w-full flex items-center justify-between px-2">
                <span className="text-xs font-bold text-gray-800">
                  Scan Dynamic QR
                </span>
                <span className="text-base font-extrabold text-gray-900">
                  {amountFormatted}
                </span>
              </div>

              <DynamicQRCode
                amount={amountFormatted.replace(/[^0-9.]/g, "") || "589.00"}
                upiId={upiIdInput}
                merchantName={merchantName}
              />
            </div>
          </div>
        )}
      </div>

      {/* ================= OPTION 2: CREDIT / DEBIT CARD ================= */}
      <div
        className={`rounded-2xl transition-all duration-200 overflow-hidden ${
          selectedMode === "card"
            ? "border-2 border-[#0e623b] bg-white shadow-xs"
            : "border border-gray-200/90 bg-white hover:border-gray-300 cursor-pointer"
        }`}
        onClick={() => onChangeMode && onChangeMode("card")}
      >
        <div className="p-4 sm:p-5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div
              className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors ${
                selectedMode === "card"
                  ? "border-[#0e623b]"
                  : "border-gray-300 bg-white"
              }`}
            >
              {selectedMode === "card" && (
                <div className="w-2.5 h-2.5 rounded-full bg-[#0e623b]" />
              )}
            </div>

            <div>
              <h3 className="font-bold text-sm sm:text-base text-gray-900">
                Credit / Debit Card
              </h3>
              <p className="text-[11px] text-gray-500 mt-0.5">
                Visa, MasterCard, RuPay, Maestro & Amex Corporate Cards
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <span className="border border-gray-200 px-2 py-0.5 rounded text-[10px] font-bold text-gray-700 bg-gray-50">
              VISA
            </span>
            <span className="border border-gray-200 px-2 py-0.5 rounded text-[10px] font-bold text-gray-700 bg-gray-50">
              MasterCard
            </span>
            <span className="border border-gray-200 px-2 py-0.5 rounded text-[10px] font-bold text-gray-700 bg-gray-50">
              RuPay
            </span>
          </div>
        </div>

        {/* Expanded Card Form */}
        {selectedMode === "card" && (
          <div
            className="border-t border-gray-100 p-5 bg-white space-y-3"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <label className="block text-[11px] font-semibold text-gray-700 mb-1">
                Card Number
              </label>
              <input
                type="text"
                placeholder="4000 1234 5678 9010"
                value={cardNumber}
                onChange={(e) => setCardNumber(e.target.value)}
                className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-gray-300 focus:outline-none focus:border-[#0e623b]"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-semibold text-gray-700 mb-1">
                  Valid Thru (MM/YY)
                </label>
                <input
                  type="text"
                  placeholder="MM/YY"
                  value={cardExpiry}
                  onChange={(e) => setCardExpiry(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-gray-300 focus:outline-none focus:border-[#0e623b]"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-gray-700 mb-1">
                  CVV
                </label>
                <input
                  type="password"
                  maxLength={4}
                  placeholder="•••"
                  value={cardCvv}
                  onChange={(e) => setCardCvv(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-gray-300 focus:outline-none focus:border-[#0e623b]"
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-gray-700 mb-1">
                Name on Card
              </label>
              <input
                type="text"
                placeholder="CARDHOLDER NAME"
                value={cardName}
                onChange={(e) => setCardName(e.target.value)}
                className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-gray-300 focus:outline-none focus:border-[#0e623b]"
              />
            </div>
          </div>
        )}
      </div>

      {/* ================= OPTION 3: NET BANKING ================= */}
      <div
        className={`rounded-2xl transition-all duration-200 overflow-hidden ${
          selectedMode === "netbanking"
            ? "border-2 border-[#0e623b] bg-white shadow-xs"
            : "border border-gray-200/90 bg-white hover:border-gray-300 cursor-pointer"
        }`}
        onClick={() => onChangeMode && onChangeMode("netbanking")}
      >
        <div className="p-4 sm:p-5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div
              className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors ${
                selectedMode === "netbanking"
                  ? "border-[#0e623b]"
                  : "border-gray-300 bg-white"
              }`}
            >
              {selectedMode === "netbanking" && (
                <div className="w-2.5 h-2.5 rounded-full bg-[#0e623b]" />
              )}
            </div>

            <div>
              <h3 className="font-bold text-sm sm:text-base text-gray-900">
                Net Banking
              </h3>
              <p className="text-[11px] text-gray-500 mt-0.5">
                54+ RBI Scheduled Banking Gateways & Corporate Accounts
              </p>
            </div>
          </div>

          <div className="w-8 h-8 rounded-lg bg-gray-50 border border-gray-200 flex items-center justify-center text-gray-600">
            <Building2 size={16} />
          </div>
        </div>

        {/* Expanded Net Banking Selector */}
        {selectedMode === "netbanking" && (
          <div
            className="border-t border-gray-100 p-5 bg-white space-y-3"
            onClick={(e) => e.stopPropagation()}
          >
            <p className="text-xs font-semibold text-gray-700">Popular Banks:</p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {["SBI", "HDFC Bank", "ICICI Bank", "Axis Bank"].map((bank) => (
                <button
                  key={bank}
                  type="button"
                  onClick={() => setSelectedBank(bank)}
                  className={`px-3 py-2 rounded-xl text-xs font-bold border transition-colors ${
                    selectedBank === bank
                      ? "bg-emerald-50 text-[#0e623b] border-[#0e623b]"
                      : "bg-white text-gray-700 border-gray-200 hover:bg-gray-50"
                  }`}
                >
                  {bank}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
