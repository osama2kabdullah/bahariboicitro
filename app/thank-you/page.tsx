"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";

function toBanglaDigits(value: string | number): string {
  const map = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];
  return String(value).replace(/\d/g, (d) => map[Number(d)]);
}

function ThankYouContent() {
  const params = useSearchParams();
  const qty = params.get("qty") || "1";
  const total = params.get("total") || "850";

  return (
    <section className="section" style={{ textAlign: "center" }}>
      <div style={{ display: "flex", justifyContent: "center", marginBottom: "10px" }}>
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#166534" strokeWidth="2.4">
          <circle cx="12" cy="12" r="10" />
          <polyline points="8 12 11 15 16 9" />
        </svg>
      </div>

      <h1 className="section-title" style={{ fontSize: "24px" }}>
        ধন্যবাদ! আপনার অর্ডার রিকোয়েস্ট গ্রহণ করা হয়েছে
      </h1>

      <p className="story-lead">
        <strong>All In One Market By &quot;Papia&quot;</strong> থেকে খুব শীঘ্রই আপনার সাথে যোগাযোগ করা হবে।
      </p>

      <div className="summary-box" style={{ textAlign: "left" }}>
        <div className="summary-row">
          <span>প্রোডাক্ট</span>
          <strong>খাঁটি গাওয়া ঘি (৫০০ গ্রাম)</strong>
        </div>
        <div className="summary-row">
          <span>পরিমাণ</span>
          <strong>{toBanglaDigits(qty)} কৌটা</strong>
        </div>
        <div className="summary-row">
          <span>মোট টাকা (COD)</span>
          <strong>{toBanglaDigits(total)} টাকা</strong>
        </div>
        <div className="summary-row">
          <span>ডেলিভারি সময়</span>
          <strong>সর্বোচ্চ ৫ দিন</strong>
        </div>
      </div>

      <p style={{ fontSize: "18px", color: "#57534e", marginBottom: "14px" }}>
        ডেলিভারি ম্যানের সামনে প্যাকেজ খুলে ঘ্রাণ ও চেখে নিয়ে রিসিভ করতে পারবেন।
      </p>

      <div className="contact-row" style={{ marginBottom: "16px" }}>
        <a href="tel:01619210053" className="contact-link">
          ফোন / WhatsApp: 01619-210053
        </a>
        <a
          href="https://www.facebook.com/bahariboicitro"
          target="_blank"
          rel="noreferrer"
          className="contact-link"
        >
          Facebook পেজে মেসেজ দিন
        </a>
      </div>

      <Link href="/" className="cta-btn">
        হোম পেজে ফিরে যান
      </Link>
    </section>
  );
}

export default function ThankYouPage() {
  return (
    <>
      <div className="top-bar">অর্ডার কনফার্মেশন</div>
      <main className="container">
        <Suspense fallback={<section className="section">লোড হচ্ছে...</section>}>
          <ThankYouContent />
        </Suspense>
      </main>
    </>
  );
}
