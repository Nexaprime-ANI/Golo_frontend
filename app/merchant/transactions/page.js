"use client";

import { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import MerchantNavbar from "../MerchantNavbar";
import { 
  Search, Calendar, Download, Wallet, Receipt, Clock, AlertCircle, 
  ChevronRight, CreditCard, X, CheckCircle2, XCircle, Tag, Layers
} from "lucide-react";
import { getMyPayments } from "../../lib/api/merchant";

export default function TransactionsPage() {
  const [activeTab, setActiveTab] = useState("All Transactions");
  const [search, setSearch] = useState("");
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 15;

  const fetchPayments = async () => {
    try {
      setLoading(true);
      const res = await getMyPayments({ limit: 100 });
      if (res?.data?.items) {
        setPayments(res.data.items);
      } else if (Array.isArray(res?.data)) {
        setPayments(res.data);
      } else if (res?.data?.data) {
        setPayments(res.data.data);
      }
    } catch (err) {
      console.error("Failed to load payments", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPayments();
  }, []);


  const filteredPayments = useMemo(() => {
    let filtered = payments;
    if (activeTab === "Paid") {
      filtered = filtered.filter(p => p.status === "captured" || p.status === "paid");
    } else if (activeTab === "Pending") {
      filtered = filtered.filter(p => p.status === "pending" || p.status === "created" || p.status === "authorized");
    } else if (activeTab === "Failed") {
      filtered = filtered.filter(p => p.status === "failed");
    } else if (activeTab === "Refunded") {
      filtered = filtered.filter(p => p.status === "refunded");
    }
    
    if (search) {
      const s = search.toLowerCase();
      filtered = filtered.filter(p => 
        (p.receipt && p.receipt.toLowerCase().includes(s)) ||
        (p.paymentId && p.paymentId.toLowerCase().includes(s)) ||
        (p.description && p.description.toLowerCase().includes(s)) ||
        (p.plan && p.plan.toLowerCase().includes(s)) ||
        (p.type && p.type.toLowerCase().includes(s)) ||
        (p.razorpayPaymentId && p.razorpayPaymentId.toLowerCase().includes(s))
      );
    }
    return filtered;
  }, [payments, activeTab, search]);

  const stats = useMemo(() => {
    let totalPaid = 0;
    let paidCount = 0;
    let pendingCount = 0;
    let failedCount = 0;
    
    payments.forEach(p => {
      if (p.status === "captured" || p.status === "paid") {
        totalPaid += (p.amount || 0);
        paidCount++;
      } else if (p.status === "created" || p.status === "authorized" || p.status === "pending") {
        pendingCount++;
      } else if (p.status === "failed" || p.status === "refunded") {
        failedCount++;
      }
    });

    return { totalPaid, totalTransactions: payments.length, paidCount, pendingCount, failedCount };
  }, [payments]);

  // Pagination calculation
  const totalPages = Math.ceil(filteredPayments.length / pageSize) || 1;
  const pagedTransactions = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return filteredPayments.slice(start, start + pageSize);
  }, [filteredPayments, currentPage, pageSize]);

  // CSV Export
  const handleExportCSV = () => {
    if (!filteredPayments || filteredPayments.length === 0) return;
    const headers = [
      "Invoice ID",
      "Type",
      "Plan / Service",
      "Billing Cycle",
      "Payment Date",
      "Amount (INR)",
      "Status",
      "Payment Method",
      "Razorpay Payment ID"
    ];

    const csvRows = filteredPayments.map(tx => {
      const typeStr = (tx.type || 'payment').toUpperCase();
      const planStr = (tx.plan || tx.description || 'AjuBaju Services').replace(/"/g, '""');
      const cycleStr = tx.billingCycle || (tx.type === 'subscription' ? 'Monthly' : 'One-time');
      const dateStr = tx.createdAt ? new Date(tx.createdAt).toLocaleString() : '';
      const amountStr = tx.amount || 0;
      const statusStr = (tx.status || 'unknown').toUpperCase();
      const methodStr = tx.method || 'Razorpay';
      const rzpStr = tx.razorpayPaymentId || '';
      return `"${tx.receipt || tx.paymentId || ''}","${typeStr}","${planStr}","${cycleStr}","${dateStr}","${amountStr}","${statusStr}","${methodStr}","${rzpStr}"`;
    });

    const csvContent = "data:text/csv;charset=utf-8," + [headers.join(","), ...csvRows].join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `merchant_transactions_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };
  
  return (
    <div className="min-h-screen bg-[#FAFAFA] text-[#1b1b1b]" style={{ fontFamily: "var(--font-poppins), system-ui, sans-serif" }}>
      <MerchantNavbar activeKey="" />
      
      <main className="w-full px-8 lg:px-10 py-8">
        <div className="mx-auto w-full max-w-[1400px] space-y-6">
          
          {/* Header Row */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div>
              <h1 className="text-[28px] font-bold text-[#1a1a1a]">Transaction History</h1>
              <p className="text-[#666] text-[14px] mt-1">Manage all your subscription payments, banner promotions, and invoices in real-time.</p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <div className="relative">
                <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#999]" />
                <input 
                  type="text" 
                  placeholder="Search by Invoice, Razorpay ID or Plan"
                  value={search}
                  onChange={(e) => {
                    setSearch(e.target.value);
                    setCurrentPage(1);
                  }}
                  className="h-[42px] w-[320px] rounded-[8px] border border-[#e5e5e5] bg-white pl-9 pr-4 text-[13px] outline-none focus:border-[#157a4f]"
                />
              </div>
              <button 
                onClick={handleExportCSV}
                className="h-[42px] flex items-center gap-2 rounded-[8px] border border-[#e5e5e5] bg-white px-4 text-[13px] font-medium text-[#333] hover:bg-[#f9f9f9]"
                title="Export current transactions to CSV"
              >
                <Download size={16} className="text-[#666]" />
                Export CSV
              </button>
            </div>
          </div>
          
          {/* Stat Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            <div className="rounded-[12px] border border-[#e5e5e5] bg-[#F4FBF7] p-5 flex items-start gap-4">
              <div className="h-10 w-10 shrink-0 rounded-[10px] bg-white flex items-center justify-center shadow-sm">
                <Wallet size={20} className="text-[#157A4F]" />
              </div>
              <div>
                <p className="text-[13px] text-[#666]">Total Paid</p>
                <p className="text-[24px] font-bold text-[#1a1a1a] mt-0.5">₹{stats.totalPaid.toLocaleString()}</p>
                <p className="text-[11px] text-[#999] mt-1">Across {stats.paidCount} successful payments</p>
              </div>
            </div>
            
            <div className="rounded-[12px] border border-[#e5e5e5] bg-white p-5 flex items-start gap-4">
              <div className="h-10 w-10 shrink-0 rounded-[10px] bg-[#F4FBF7] flex items-center justify-center">
                <Receipt size={20} className="text-[#157A4F]" />
              </div>
              <div>
                <p className="text-[13px] text-[#666]">Total Transactions</p>
                <p className="text-[24px] font-bold text-[#1a1a1a] mt-0.5">{stats.totalTransactions}</p>
                <p className="text-[11px] text-[#999] mt-1">Subscriptions, Banners & Payments</p>
              </div>
            </div>
            
            <div className="rounded-[12px] border border-[#e5e5e5] bg-white p-5 flex items-start gap-4">
              <div className="h-10 w-10 shrink-0 rounded-[10px] bg-[#FFF9E6] flex items-center justify-center">
                <Clock size={20} className="text-[#F59E0B]" />
              </div>
              <div>
                <p className="text-[13px] text-[#666]">Pending</p>
                <p className="text-[24px] font-bold text-[#1a1a1a] mt-0.5">{stats.pendingCount}</p>
                <p className="text-[11px] text-[#999] mt-1">Payments awaiting completion</p>
              </div>
            </div>
            
            <div className="rounded-[12px] border border-[#e5e5e5] bg-white p-5 flex items-start gap-4">
              <div className="h-10 w-10 shrink-0 rounded-[10px] bg-[#FEF2F2] flex items-center justify-center">
                <AlertCircle size={20} className="text-[#EF4444]" />
              </div>
              <div>
                <p className="text-[13px] text-[#666]">Failed / Refunded</p>
                <p className="text-[24px] font-bold text-[#1a1a1a] mt-0.5">{stats.failedCount}</p>
                <p className="text-[11px] text-[#999] mt-1">Across {stats.failedCount} transactions</p>
              </div>
            </div>
          </div>
          
          {/* Main Table Container */}
          <div className="rounded-[12px] border border-[#e5e5e5] bg-white overflow-hidden shadow-sm">
            {/* Tabs */}
            <div className="flex items-center gap-2 px-6 py-4 border-b border-[#e5e5e5] overflow-x-auto">
              {["All Transactions", "Paid", "Pending", "Failed", "Refunded"].map((tab) => (
                <button
                  key={tab}
                  onClick={() => {
                    setActiveTab(tab);
                    setCurrentPage(1);
                  }}
                  className={`px-4 py-2 text-[13px] font-medium rounded-[8px] whitespace-nowrap transition-colors ${
                    activeTab === tab 
                      ? "bg-[#F4FBF7] text-[#157A4F] border border-[#CDE9D9]" 
                      : "bg-white text-[#666] border border-transparent hover:bg-[#f5f5f5]"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
            
            {/* Table */}
            <div className="overflow-x-auto">
              <table className="w-full min-w-[1050px] text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#f0f0f0] bg-[#FAFAFA]">
                    <th className="px-6 py-4 text-[12px] font-semibold text-[#666]">Invoice ID / Order</th>
                    <th className="px-6 py-4 text-[12px] font-semibold text-[#666]">Type</th>
                    <th className="px-6 py-4 text-[12px] font-semibold text-[#666]">Plan / Service</th>
                    <th className="px-6 py-4 text-[12px] font-semibold text-[#666]">Billing Cycle</th>
                    <th className="px-6 py-4 text-[12px] font-semibold text-[#666]">Payment Date</th>
                    <th className="px-6 py-4 text-[12px] font-semibold text-[#666]">Amount</th>
                    <th className="px-6 py-4 text-[12px] font-semibold text-[#666]">Status</th>
                    <th className="px-6 py-4 text-[12px] font-semibold text-[#666]">Payment Method</th>
                    <th className="px-6 py-4 text-[12px] font-semibold text-[#666]">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {loading ? (
                    <tr><td colSpan="9" className="px-6 py-8 text-center text-[13px] text-[#666]">Loading transactions...</td></tr>
                  ) : pagedTransactions.length === 0 ? (
                    <tr><td colSpan="9" className="px-6 py-8 text-center text-[13px] text-[#666]">No transactions found.</td></tr>
                  ) : pagedTransactions.map((tx, idx) => {
                    const statusText = (tx.status || 'unknown').charAt(0).toUpperCase() + (tx.status || 'unknown').slice(1);
                    const isSuccess = tx.status === "captured" || tx.status === "paid";
                    const isPending = tx.status === "pending" || tx.status === "created" || tx.status === "authorized";
                    const isFailed = tx.status === "failed";
                    const method = tx.method ? tx.method.toUpperCase() : "RAZORPAY";
                    const txType = tx.type || (tx.notes?.type) || 'payment';

                    return (
                      <tr key={tx.paymentId || idx} className="border-b border-[#f0f0f0] hover:bg-[#fafafa] transition-colors group">
                        <td className="px-6 py-4 text-[13px]">
                          <span className="font-medium text-[#157A4F] block">
                            {tx.receipt || String(tx.paymentId || "").substring(0, 14)}
                          </span>
                          {tx.razorpayPaymentId && (
                            <span className="text-[11px] text-[#999] font-mono block mt-0.5">
                              {tx.razorpayPaymentId}
                            </span>
                          )}
                        </td>
                        <td className="px-6 py-4">
                          {txType === 'subscription' ? (
                            <span className="inline-flex items-center gap-1 rounded-full bg-[#F3E8FF] px-2.5 py-0.5 text-[11px] font-semibold text-[#7E22CE]">
                              Subscription
                            </span>
                          ) : txType === 'banner' ? (
                            <span className="inline-flex items-center gap-1 rounded-full bg-[#E0F2FE] px-2.5 py-0.5 text-[11px] font-semibold text-[#0369A1]">
                              Banner
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 rounded-full bg-[#ECFDF5] px-2.5 py-0.5 text-[11px] font-semibold text-[#047857]">
                              Payment
                            </span>
                          )}
                        </td>
                        <td className="px-6 py-4 text-[13px] text-[#333] font-medium max-w-[240px] truncate">
                          {tx.plan || tx.description || "AjuBaju Services"}
                        </td>
                        <td className="px-6 py-4 text-[13px] text-[#666]">
                          {tx.billingCycle ? (tx.billingCycle.charAt(0).toUpperCase() + tx.billingCycle.slice(1)) : (txType === 'subscription' ? 'Monthly' : 'One-time')}
                        </td>
                        <td className="px-6 py-4 text-[13px] text-[#666] whitespace-nowrap">
                          {tx.createdAt ? new Date(tx.createdAt).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' }) : "-"}
                        </td>
                        <td className="px-6 py-4 text-[13px] font-bold text-[#333] whitespace-nowrap">
                          ₹{(tx.amount || 0).toLocaleString()}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold ${
                            isSuccess ? "bg-[#F0FDF4] text-[#166534]" :
                            isPending ? "bg-[#FFFBEB] text-[#B45309]" :
                            isFailed ? "bg-[#FEF2F2] text-[#991B1B]" :
                            "bg-[#EFF6FF] text-[#1E3A8A]"
                          }`}>
                            <span className={`h-1.5 w-1.5 rounded-full ${
                              isSuccess ? "bg-[#166534]" :
                              isPending ? "bg-[#B45309]" :
                              isFailed ? "bg-[#991B1B]" :
                              "bg-[#1E3A8A]"
                            }`} />
                            {statusText}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-[13px] text-[#666] whitespace-nowrap">
                          <span className={`font-bold italic text-[10px] border border-[#e5e5e5] bg-white rounded px-2 py-0.5 shadow-sm text-[#333]`}>
                            {method}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <Link 
                            href={`/merchant/transactions/${tx.paymentId}`} 
                            className="inline-flex items-center gap-1 text-[12px] font-semibold text-[#157A4F] hover:underline"
                          >
                            Details <ChevronRight size={14} />
                          </Link>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            
            {/* Pagination */}
            <div className="flex items-center justify-between px-6 py-4 border-t border-[#e5e5e5]">
              <p className="text-[12px] text-[#666]">
                Showing {filteredPayments.length > 0 ? (currentPage - 1) * pageSize + 1 : 0} to {Math.min(currentPage * pageSize, filteredPayments.length)} of {filteredPayments.length} transactions
              </p>
              <div className="flex items-center gap-2">
                <button 
                  onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                  disabled={currentPage <= 1}
                  className={`h-8 w-8 rounded-[6px] border border-[#e5e5e5] bg-white flex items-center justify-center text-[#999] hover:bg-[#f9f9f9] ${currentPage <= 1 ? 'opacity-40 cursor-not-allowed' : ''}`}
                >
                  <ChevronRight size={14} className="rotate-180" />
                </button>
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((pg) => (
                  <button 
                    key={pg}
                    onClick={() => setCurrentPage(pg)}
                    className={`h-8 w-8 rounded-[6px] text-[12px] font-medium transition-colors ${
                      currentPage === pg 
                        ? "bg-[#157A4F] text-white shadow-sm" 
                        : "bg-transparent text-[#666] hover:bg-[#f5f5f5]"
                    }`}
                  >
                    {pg}
                  </button>
                ))}
                <button 
                  onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                  disabled={currentPage >= totalPages}
                  className={`h-8 w-8 rounded-[6px] border border-[#e5e5e5] bg-white flex items-center justify-center text-[#666] hover:bg-[#f9f9f9] ${currentPage >= totalPages ? 'opacity-40 cursor-not-allowed' : ''}`}
                >
                  <ChevronRight size={14} />
                </button>
              </div>
            </div>
          </div>
          
          {/* Footer */}
          <div className="flex flex-col sm:flex-row items-center justify-between pt-6 pb-2 text-[12px] text-[#999] border-t border-[#e5e5e5] mt-8">
            <p>© 2026 AjuBaju Merchant. All rights reserved.</p>
            <div className="flex items-center gap-6 mt-3 sm:mt-0">
              <a href="#" className="hover:text-[#666]">Privacy Policy</a>
              <a href="#" className="hover:text-[#666]">Terms of Service</a>
            </div>
          </div>
          
        </div>
      </main>
    </div>
  );
}
