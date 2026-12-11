"use client";

import Image from "next/image";
import { startTransition, useEffect, useState, useRef, FormEvent } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import Lightbox from "yet-another-react-lightbox";
import Captions from "yet-another-react-lightbox/plugins/captions";
import Counter from "yet-another-react-lightbox/plugins/counter";
import "yet-another-react-lightbox/styles.css";
import "yet-another-react-lightbox/plugins/captions.css";
import "yet-another-react-lightbox/plugins/counter.css";

const UNIT_PRICE = 750;
const DELIVERY_CHARGE = 100;

const SLIDES = [
  {
    src: "/images/ghee-texture-1.jpg",
    alt: "ঘি এর টেক্সচার",
    caption: "ঘি এর টেক্সচার",
  },
  {
    src: "/images/ghee-texture-2.jpg",
    alt: "গরম ভাত ও ভর্তার সাথে গাওয়া ঘি",
    caption: "গরম ভাত আর ভর্তায় অসাধারণ স্বাদ",
  },
  {
    src: "/images/ghee-making.jpg",
    alt: "টাটকা দুধের ক্রিম জাল দেওয়ার দৃশ্য",
    caption: "গরুর টাটকা দুধের ক্রিম দীর্ঘক্ষণ জাল দেওয়া",
  },
  {
    src: "/images/ghee-jar.jpg",
    alt: "৫০০ গ্রাম সিল করা প্লাস্টিক কৌটা",
    caption: "৫০০ গ্রাম কৌটা — রুম টেম্পারেচারে ৬ মাস ভালো থাকে",
  },
];

// Replace with your real Facebook Reel embed URLs
const FB_REELS = [
  {
    title: "ঘি-এর খাঁটি ঘ্রাণ ও দানা দেখুন",
    embedUrl:
      "https://www.facebook.com/plugins/video.php?height=476&href=https%3A%2F%2Fwww.facebook.com%2Freel%2F1761331651863151%2F&show_text=false&width=267&t=0",
  },
  {
    title: "ঘি ভিডিও ৩",
    embedUrl:
      "https://www.facebook.com/plugins/video.php?height=476&href=https%3A%2F%2Fwww.facebook.com%2Freel%2F1213740444092625%2F&show_text=false&width=267&t=0",
  },
  {
    title: "ঘি ভিডিও ৪",
    embedUrl:
      "https://www.facebook.com/plugins/video.php?height=476&href=https%3A%2F%2Fwww.facebook.com%2Freel%2F1306376801419225%2F&show_text=false&width=267&t=0",
  },
  {
    title: "ঘি ভিডিও ৫",
    embedUrl:
      "https://www.facebook.com/plugins/video.php?height=476&href=https%3A%2F%2Fwww.facebook.com%2Freel%2F1394317748579308%2F&show_text=false&width=267&t=0",
  },
  {
    title: "ঘি ভিডিও ৬",
    embedUrl:
      "https://www.facebook.com/plugins/video.php?height=476&href=https%3A%2F%2Fwww.facebook.com%2Freel%2F1013291420774240%2F&show_text=false&width=267&t=0",
  },
  {
    title: "ঘি ভিডিও ৭",
    embedUrl:
      "https://www.facebook.com/plugins/video.php?height=476&href=https%3A%2F%2Fwww.facebook.com%2Freel%2F684456557436839%2F&show_text=false&width=267&t=0",
  },
  {
    title: "ঘি তৈরির প্রক্রিয়া",
    embedUrl:
      "https://www.facebook.com/plugins/video.php?height=476&href=https%3A%2F%2Fwww.facebook.com%2Freel%2F1728493318090021%2F&show_text=false&width=267&t=0",
  },
];

const FAQS = [
  {
    q: "অগ্রিম টাকা দিতে হবে কি?",
    a: "না, ১ টাকাও অগ্রিম লাগবে না। পণ্য হাতে পেয়ে ক্যাশ অন ডেলিভারিতে পেমেন্ট করবেন।",
  },
  {
    q: "ডেলিভারি ম্যানের সামনে চেক করার সুযোগ আছে?",
    a: "হ্যাঁ, ডেলিভারি ম্যানের সামনে প্যাকেজ খুলে ঘ্রাণ ও চেখে নিয়ে রিসিভ করতে পারবেন।",
  },
  {
    q: "ফ্রিজে রাখতে হবে কি?",
    a: "কোনো ফ্রিজিং লাগবে না। কৌটার মুখ সম্পূর্ণ বন্ধ রেখে রুম টেম্পারেচারে ৬ মাস অনায়াসে ভালো থাকবে।",
  },
  {
    q: "এতে কোনো ভেজাল বা প্রিজারভেটিভ আছে?",
    a: "নেই। শুধু গরুর টাটকা দুধ থেকে ক্রিম বের করে চুলায় অনেকক্ষণ জাল দিয়ে বানানো হয়।",
  },
  {
    q: "ডেলিভারি কত দিনে পাবো?",
    a: "সারা বাংলাদেশে ডেলিভারি চার্জ ১০০ টাকা এবং ডেলিভারি সময় সর্বোচ্চ ৫ দিন।",
  },
];

const QTY_OPTIONS = [
  {
    value: 1,
    weight: "৫০০ গ্রাম",
    price: 750,
    oldPrice: null,
    tag: "",
    isSale: false,
    img: "/images/jar-1.jpg",
  },
  {
    value: 2,
    weight: "১ কেজি",
    price: 1400,
    oldPrice: 1500,
    tag: "১০০/= ছাড়",
    isSale: true,
    img: "/images/jar-2.jpg",
  },
  {
    value: 3,
    weight: "১.৫ কেজি",
    price: 2050,
    oldPrice: 2250,
    tag: "২০০/= ছাড়",
    isSale: true,
    img: "/images/jar-3.jpg",
  },
];

function toBanglaDigits(value: string | number): string {
  const map = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];
  return String(value).replace(/\d/g, (d) => map[Number(d)]);
}

export default function LandingPage() {
  const [slideIdx, setSlideIdx] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [swiperMounted, setSwiperMounted] = useState(false);
  const prevBtnRef = useRef<HTMLButtonElement | null>(null);
  const nextBtnRef = useRef<HTMLButtonElement | null>(null);

  const reelPrevBtnRef = useRef<HTMLButtonElement | null>(null);
  const reelNextBtnRef = useRef<HTMLButtonElement | null>(null);
  
  useEffect(() => {
    startTransition(() => setSwiperMounted(true));
  }, []);
  // On-page checkout state
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [qty, setQty] = useState(1);
  const [submitting, setSubmitting] = useState(false);
  const [submittedOrder, setSubmittedOrder] = useState<{
    name: string;
    phone: string;
    address: string;
    qty: number;
    total: number;
  } | null>(null);

  const currentSlide = SLIDES[slideIdx];
  // const subtotal = UNIT_PRICE * qty;
  // const total = subtotal + DELIVERY_CHARGE;
  const selectedOption = QTY_OPTIONS.find((item) => item.value === qty) || QTY_OPTIONS[0];
  const subtotal = selectedOption.price;
  const total = subtotal + DELIVERY_CHARGE;

  const prevSlide = () => {
    setSlideIdx((prev) => (prev === 0 ? SLIDES.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setSlideIdx((prev) => (prev === SLIDES.length - 1 ? 0 : prev + 1));
  };

  const handleOrderSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setSubmitting(true);

    setTimeout(() => {
      setSubmitting(false);
      setSubmittedOrder({
        name,
        phone,
        address,
        qty,
        total,
      });
      const el = document.getElementById("order-section");
      el?.scrollIntoView({ behavior: "smooth" });
    }, 950);
  };

  return (
    <>
      <div className="top-bar">
        সারা বাংলাদেশ ক্যাশ অন ডেলিভারি • পন্য চেক করে টাকা দিবেন
      </div>

      <main className="container">

        <Image
          src="/images/logo-1.png"
          alt="logo"
          width={400}
          height={400}
          style={{ width: "100%", height: "auto", maxWidth: "320px", margin: "0 auto 16px" }}
          priority
        />

        {/* Hero */}
        <section className="section">
          <div className="hero-grid">
            <div className="offer-spotlight">
              <div className="offer-price-hero">
                <span className="offer-amount">টাটকা দুধের ক্রিম জাল দিয়ে বানানো ঘি</span>
              </div>

              <p className="offer-trust-line">
                অগ্রিম ১ টাকাও লাগবে না • হাতে পেয়ে চেখে রিসিভ করুন
              </p>

              <a href="#order-section" className="cta-btn offer-cta-btn">
                এখনই অর্ডার করুন
              </a>
            </div>

            <div
              className="hero-img-wrap"
              title="বড় করে দেখতে ক্লিক করুন"
            >
              <Image
                src="/images/ghee-texture-3.jpg"
                alt="৫০০ গ্রাম খাঁটি গাওয়া ঘি"
                width={640}
                height={480}
                priority
                style={{ width: "100%", height: "auto" }}
              />
            </div>
          </div>
        </section>

        {/* Facebook Reels Slider */}
        <section className="section">
          <div className="slider-header">
            <h2 className="section-title" style={{ marginBottom: 0 }}>
              সম্পূর্ণ নিজস্ব তত্বাবধায়নে তৈরী হয়।
            </h2>
          </div>

          <Swiper
            modules={[Pagination, Navigation]}
            spaceBetween={12}
            slidesPerView={1.18}
            loop={true}
            speed={600}
            autoHeight={false}
            breakpoints={{
              900: {
                slidesPerView: 2,
                spaceBetween: 16,
              },
            }}
            pagination={{ clickable: true }}
            navigation={{
              prevEl: reelPrevBtnRef.current,
              nextEl: reelNextBtnRef.current,
            }}
            onBeforeInit={(swiper) => {
              if (typeof swiper.params.navigation !== "boolean" && swiper.params.navigation) {
                swiper.params.navigation.prevEl = reelPrevBtnRef.current;
                swiper.params.navigation.nextEl = reelNextBtnRef.current;
              }
            }}
            className="ghee-swiper reels-swiper"
          >
            {FB_REELS.map((reel, idx) => (
              <SwiperSlide key={`${reel.embedUrl}-${idx}`}>
                <iframe
                  src={reel.embedUrl}
                  className="reel-frame"
                  loading="lazy"
                  allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                  allowFullScreen
                  title={reel.title}
                />
              </SwiperSlide>
            ))}
          </Swiper>
          <div className="slider-nav-group">
            <button
              ref={reelPrevBtnRef}
              type="button"
              className="custom-nav-btn"
              aria-label="আগের ভিডিও"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="15 18 9 12 15 6" />
              </svg>
            </button>
            <button
              ref={reelNextBtnRef}
              type="button"
              className="custom-nav-btn"
              aria-label="পরের ভিডিও"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </button>
          </div>
        </section>

<section className="offer-section" aria-label="স্পেশাল অফার প্রাইসিং">
  <div className="offer-top-container">
    <p className="offer-quantity">পরিমাণঃ আধা কেজি</p>

    <p className="offer-price-row">
      দামঃ {' '}
      <span className="offer-amount-wrap">
        ৭৫০
        <svg
          className="offer-yellow-underline"
          viewBox="0 0 130 22"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path
            d="M3 7C42 3 88 4 127 7"
            stroke="#FACC15"
            strokeWidth="4.5"
            strokeLinecap="round"
          />
          <path
            d="M10 15C46 11 84 12 118 15"
            stroke="#FACC15"
            strokeWidth="4"
            strokeLinecap="round"
          />
        </svg>
      </span>{' '}
      টাকা
    </p>
  </div>

  <hr className="offer-divider" />

  <div className="offer-bottom-container">
    <div className="offer-delivery-info">
      <p>ঢাকার মধ্যে ডেলিভারি চার্জঃ ৭০ টাকা</p>
      <p>ঢাকার বাহিরে ডেলিভারি চার্জঃ ১০০ টাকা</p>
    </div>

    <button type="button" className="offer-cta-button">
      অর্ডার করতে চাই
    </button>
  </div>
</section>

        {/* Photo Slider + Story (Column-wise on Mobile & Desktop) */}
        <section className="section">
          <div className="story-stack">
            <div>
              {swiperMounted ? (
                <Swiper
                modules={[Autoplay, Pagination, Navigation]}
                spaceBetween={12}
                slidesPerView={1.18}
                loop={true}
                speed={650}
                autoHeight={false}
                breakpoints={{
                  900: {
                    slidesPerView: 2,
                    spaceBetween: 16,
                  },
                }}
                autoplay={{
                  delay: 3000,
                  disableOnInteraction: false,
                  pauseOnMouseEnter: true,
                }}
                pagination={{ clickable: true }}
                navigation={{
                  prevEl: prevBtnRef.current,
                  nextEl: nextBtnRef.current,
                }}
                onBeforeInit={(swiper) => {
                  if (typeof swiper.params.navigation !== "boolean" && swiper.params.navigation) {
                    swiper.params.navigation.prevEl = prevBtnRef.current;
                    swiper.params.navigation.nextEl = nextBtnRef.current;
                  }
                }}
                onSlideChange={(swiper) => setSlideIdx(swiper.realIndex)}
                className="ghee-swiper"
              >
                {SLIDES.map((item, idx) => (
                  <SwiperSlide key={item.src}>
                    <Image
                      src={item.src}
                      alt={item.alt}
                      width={1000}
                      height={700}
                      sizes="(max-width: 900px) 85vw, 340px"
                      className="ghee-slide-img"
                      onClick={() => {
                        setSlideIdx(idx);
                        setLightboxOpen(true);
                      }}
                    />
                    <p className="ghee-slide-caption">
                      {item.caption} ({toBanglaDigits(idx + 1)}/{toBanglaDigits(SLIDES.length)})
                    </p>
                  </SwiperSlide>
                ))}
                </Swiper>
              ) : (
                <div className="ghee-swiper">
                  <Image
                    src={SLIDES[0].src}
                    alt={SLIDES[0].alt}
                    width={1000}
                    height={700}
                    sizes="(max-width: 900px) 85vw, 340px"
                    className="ghee-slide-img"
                  />
                  <p className="ghee-slide-caption">{SLIDES[0].caption}</p>
                </div>
              )}
              <div className="slider-nav-group">
                <button
                  ref={prevBtnRef}
                  type="button"
                  className="custom-nav-btn"
                  aria-label="আগের ছবি"
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="15 18 9 12 15 6" />
                  </svg>
                </button>
                <button
                  ref={nextBtnRef}
                  type="button"
                  className="custom-nav-btn"
                  aria-label="পরের ছবি"
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="9 18 15 12 9 6" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Specs + Return Policy */}
        <section className="section">
          <div className="two-col">
            <div>
              <Image
                src="/images/papia-shop-trust.jpg"
                alt='All In One Market By "Papia" কাউন্টার ও সাজানো পণ্য'
                width={640}
                height={640}
                sizes="(max-width: 900px) 100vw, 480px"
                style={{
                  width: "100%",
                  height: "auto",
                }}
              />
            </div>

            <div>
              <h2 className="section-title">রিটার্ন বা রিপ্লেসমেন্ট</h2>
              <ul className="info-list">
                <li className="info-item">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  <span>
                    ডেলিভারি ম্যানের সামনে প্যাকেজ খুলে ঘ্রাণ ও চেখে নিয়ে রিসিভ করতে পারবেন।
                  </span>
                </li>
                <li className="info-item">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  <span>
                    পণ্য নষ্ট হলে ডেলিভারি চার্জসহ টাকা ফেরত দেওয়া হবে। ভুল পণ্য দিলে প্রতিস্থাপন করা হবে।
                  </span>
                </li>
                <li className="info-item">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4">
                    <path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
                    <line x1="12" y1="9" x2="12" y2="13" />
                    <line x1="12" y1="17" x2="12.01" y2="17" />
                  </svg>
                  <span>
                    ডেলিভারি ম্যানের সামনে চেক করার পর অভিযোগ গ্রহণযোগ্য নয়। ছবি বা ভিডিও রাখা প্রয়োজন।
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Single-Page Checkout + Thank You Section */}
        <section id="order-section" className="section">
          {submittedOrder ? (
            <div style={{ textAlign: "center" }}>
              <div style={{ display: "flex", justifyContent: "center", marginBottom: "10px" }}>
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#166534" strokeWidth="2.4">
                  <circle cx="12" cy="12" r="10" />
                  <polyline points="8 12 11 15 16 9" />
                </svg>
              </div>
              <h2 className="section-title" style={{ fontSize: "24px" }}>
                ধন্যবাদ! আপনার অর্ডার রিকোয়েস্ট গ্রহণ করা হয়েছে
              </h2>
              <p className="story-lead">
                <strong>All In One Market By &quot;Papia&quot;</strong> থেকে শীঘ্রই কল বা মেসেজে কনফার্ম করা হবে।
              </p>

              <div className="summary-box" style={{ textAlign: "left", maxWidth: "520px", margin: "14px auto" }}>
                <div className="summary-row">
                  <span>নাম</span>
                  <strong>{submittedOrder.name}</strong>
                </div>
                <div className="summary-row">
                  <span>মোবাইল</span>
                  <strong>{submittedOrder.phone}</strong>
                </div>
                <div className="summary-row">
                  <span>পরিমাণ</span>
                  <strong>{toBanglaDigits(submittedOrder.qty)} কৌটা (৫০০ গ্রাম করে)</strong>
                </div>
                <div className="summary-row">
                  <span>মোট (ক্যাশ অন ডেলিভারি)</span>
                  <strong>{toBanglaDigits(submittedOrder.total)} টাকা</strong>
                </div>
                <div className="summary-row">
                  <span>ডেলিভারি সময়</span>
                  <strong>সর্বোচ্চ ৫ দিন</strong>
                </div>
              </div>

              <button
                type="button"
                className="cta-btn"
                style={{ maxWidth: "320px", margin: "0 auto", animation: "none" }}
                onClick={() => setSubmittedOrder(null)}
              >
                নতুন অর্ডার করুন
              </button>
            </div>
          ) : (
            <>
              <h2 className="section-title">অর্ডার ফর্ম</h2>
              <form onSubmit={handleOrderSubmit} className="checkout-grid">
                <div>
                  <div className="form-group">
                    <div className="qty-grid" role="radiogroup" aria-label="পরিমাণ নির্বাচন">
                      {QTY_OPTIONS.map((item) => {
                        const isSelected = qty === item.value;
                        return (
                          <button
                            key={item.value}
                            type="button"
                            role="radio"
                            aria-checked={isSelected}
                            onClick={() => setQty(item.value)}
                            className={`qty-card ${isSelected ? "selected" : ""}`}
                          >
                            <span className={`${item.isSale ? "qty-badge sale" : ""}`}>
                              {item.tag}
                            </span>
                            <div className="qty-img-wrap">
                              <Image
                                src={item.img}
                                alt={`${item.weight} গাওয়া ঘি`}
                                width={320}
                                height={240}
                                style={{ width: "100%", height: "100%", objectFit: "contain" }}
                              />
                            </div>
                            {/* <div className="qty-body">
                              <span className="qty-weight">{item.weight}</span>
                              <span className="qty-price-group">
                                {item.oldPrice && (
                                  <span className="qty-old-price">
                                    {toBanglaDigits(item.oldPrice)}৳
                                  </span>
                                )}
                                <span className="qty-price">
                                  {toBanglaDigits(item.price)} টাকা
                                </span>
                              </span>
                            </div> */}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="name">
                      আপনার নাম
                    </label>
                    <input
                      id="name"
                      type="text"
                      required
                      className="form-input"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="phone">
                      মোবাইল নম্বর
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      required
                      className="form-input"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="address">
                      সম্পূর্ণ ঠিকানা (জেলা, থানা/উপজেলা, বাসা/এলাকার ঠিকানা)
                    </label>
                    <input
                      id="address"
                      type="text"
                      required
                      className="form-input"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                    />
                  </div>
                </div>

                <div className="summary-sticky">
                  <div className="summary-box">
                    <div className="summary-row">
                      <span>ঘি-এর দাম ({selectedOption.weight})</span>
                      <strong>{toBanglaDigits(subtotal)} টাকা</strong>
                    </div>
                    <div className="summary-row">
                      <span>ডেলিভারি চার্জ (সারা বাংলাদেশ)</span>
                      <strong>{toBanglaDigits(DELIVERY_CHARGE)} টাকা</strong>
                    </div>
                    <div className="summary-total">
                      <span>সর্বমোট পরিশোধযোগ্য</span>
                      <span>{toBanglaDigits(total)} টাকা</span>
                    </div>
                  </div>

                  <button type="submit" className="cta-btn" disabled={submitting}>
                    {submitting ? (
                      <>
                        <span className="spinner" aria-hidden="true" />
                        অর্ডার সম্পন্ন হচ্ছে...
                      </>
                    ) : (
                      `অর্ডার কনফার্ম করুন — ${toBanglaDigits(total)} টাকা`
                    )}
                  </button>
                </div>
              </form>
            </>
          )}
        </section>

        {/* FAQ + Floating Contact */}
        <section className="section">
          <div className="faq-list">
            {FAQS.map((item) => (
              <details key={item.q} className="faq-item">
                <summary className="faq-q">
                  <span>{item.q}</span>
                  <span className="faq-icon" aria-hidden="true">+</span>
                </summary>
                <div className="faq-a">{item.a}</div>
              </details>
            ))}
          </div>
        </section>

        <div className="floating-chat-buttons">
          {/* Messenger Button */}
          <a
            href="https://m.me/bahariboicitro"
            target="_blank"
            rel="noreferrer"
            aria-label="Chat on Messenger"
            className="floating-btn messenger-btn"
          >
            <svg width="28" height="28" viewBox="0 0 24 24" fill="#FFFFFF" aria-hidden="true">
              <path d="M12 0C5.373 0 0 4.974 0 11.111c0 3.498 1.744 6.614 4.469 8.654V24l4.088-2.242c1.092.301 2.246.464 3.443.464 6.627 0 12-4.974 12-11.111S18.627 0 12 0zm1.191 14.963l-3.055-3.26-5.963 3.26L10.732 8l3.131 3.259L19.752 8l-6.561 6.963z" />
            </svg>
          </a>

          {/* WhatsApp Button */}
          <a
            href="https://wa.me/8801619210053"
            target="_blank"
            rel="noreferrer"
            aria-label="Chat on WhatsApp"
            className="floating-btn whatsapp-btn"
          >
            <svg width="28" height="28" viewBox="0 0 32 32" fill="#FFFFFF" aria-hidden="true">
              <path d="M16 .5C7.44.5.5 7.44.5 16c0 2.74.72 5.42 2.08 7.78L.38 31.62l8.04-2.11A15.43 15.43 0 0 0 16 31.5C24.56 31.5 31.5 24.56 31.5 16S24.56.5 16 .5zm7.47 18.7c-.4-.2-2.37-1.17-2.74-1.3-.37-.14-.64-.2-.9.2-.27.4-1.03 1.3-1.27 1.57-.23.27-.47.3-.87.1-.4-.2-1.7-.63-3.23-2-1.2-1.07-2-2.38-2.24-2.78-.23-.4-.02-.62.18-.82.18-.18.4-.47.6-.7.2-.23.27-.4.4-.67.13-.27.07-.5-.03-.7-.1-.2-.9-2.17-1.24-2.97-.33-.78-.66-.68-.9-.69h-.77c-.27 0-.7.1-1.07.5-.37.4-1.4 1.37-1.4 3.34s1.43 3.87 1.63 4.14c.2.27 2.82 4.3 6.83 6.03.95.41 1.7.66 2.28.84.96.3 1.83.26 2.52.16.77-.12 2.37-.97 2.7-1.9.34-.94.34-1.74.24-1.9-.1-.17-.37-.27-.77-.47z" />
            </svg>
          </a>
        </div>

        <footer className="section">
          © ২০২৬ All In One Market By "Papia"। সর্বস্বত্ব সংরক্ষিত।
        </footer>

      </main>

      {/* Sticky Mobile CTA */}
      <div className="sticky-bar">
        <div className="sticky-inner">
          <div className="sticky-price">
            ৫০০ গ্রাম: ৮৫০ টাকা
          </div>
          <a href="#order-section" className="cta-btn sticky-btn">
            অর্ডার করুন
          </a>
        </div>
      </div>

      <Lightbox
        open={lightboxOpen}
        close={() => setLightboxOpen(false)}
        index={slideIdx}
        on={{
          view: ({ index }) => setSlideIdx(index),
        }}
        plugins={[Captions, Counter]}
        captions={{ descriptionTextAlign: "center" }}
        slides={SLIDES.map((item) => ({
          src: item.src,
          alt: item.alt,
          description: item.caption,
        }))}
      />
    </>
  );
}
