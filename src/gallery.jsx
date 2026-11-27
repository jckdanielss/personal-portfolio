/* gallery.jsx — fullscreen gallery
   two modes: gsap seamless-loop card stack (klori) · thumbnail carousel (cavitemototech)
   images: gallery/<slug>/<name>.png
   to add a project: add slug to GALLERY_DATA and gallery:"slug" in sections.jsx */

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { Draggable } from "gsap/Draggable";

gsap.registerPlugin(Draggable);

const GALLERY_DATA = {
  klori: {
    title: "Klori",
    blurb: "A calorie & macro tracker I'm building in Flutter — log meals, track water, build recipes, and hit a daily goal.",
    url: "https://klori.ogm1.com",
    slides: [
      { bg: "gallery/klori/login.png",    label: "Sign In",        desc: "Email + password or one-tap social login with Google, Facebook, and Apple." },
      { bg: "gallery/klori/home.png",     label: "Home",           desc: "Daily calorie progress, macro ring, AI credits, and hydration all on one screen." },
      { bg: "gallery/klori/meal_log.png", label: "Meal Log",       desc: "Log by meal type — Breakfast, Lunch, Merienda, Dinner — with brand, weight, and kcal." },
      { bg: "gallery/klori/profile.png",  label: "Profile",        desc: "Set your daily calorie goal, meal budget, height, and weight to personalise your targets." },
      { bg: "gallery/klori/recipe.png",   label: "Recipe Builder", desc: "Add ingredients, set servings, and watch live nutrition totals update as you type." },
    ],
  },
  cavitemototech: {
    title: "Cavite Moto-Tech Hub",
    blurb: "My thesis project, where I was the main programmer. ERP for motorcycle shops in the Philippines. Booking, inventory, billing, a 3D CVT configurator, and seven roles from customer to super admin — all in one system.",
    url: "https://cavitemototech.ogm1.com",
    type: "thumbnail",
    slides: [
      { bg: "gallery/cavite_mototech/home_current.png",       label: "Home",              alt: "Homepage with a rotating 3D CVT model beside the parts and repairs pitch", desc: "Current landing page. The live 3D CVT model sits beside shop, parts, and service counts, with Assembled, Exploded, and X-ray toggles." },
      { bg: "gallery/cavite_mototech/customizer_current.png", label: "3D CVT Workbench",  alt: "CVT workbench showing a 3D CVT assembly and the build setup panel", desc: "Three.js CVT workbench. Pick your motorcycle, inspect the 52-part assembly in assembled, exploded, or x-ray view, and plan part changes before buying." },
      { bg: "gallery/cavite_mototech/home_compare.png",       label: "Home — Why Use It", alt: "Homepage section listing real stock, known shops, and verified reviews, above service category cards", desc: "Homepage value section: real stock only, every part tied to its shop, and reviews tied to finished paid jobs. Category cards below lead into parts, shops, services, and the 3D builder." },
      { bg: "gallery/cavite_mototech/about_current.png",      label: "About",             alt: "About page hero with a 3D CVT belt and pulley model tagged Workshops, Parts, and Bookings", desc: "About page. Explains how the hub connects riders and local shops, with a 3D CVT render as the hero." },
      { bg: "gallery/cavite_mototech/manager_dashboard.png",  label: "Manager Dashboard", alt: "Shop manager dashboard with today's assigned, ongoing, and pending jobs and quick navigation", desc: "Shop manager view. Today's jobs at a glance, mechanic availability, and shortcuts to bookings, services, inventory, procurement, and alerts. Test shop data." },
      { bg: "gallery/cavite_mototech/owner_revenue.png",      label: "Owner — Revenue",   alt: "Shop owner revenue and sales overview with revenue, expenses, and net profit cards and a trend chart", desc: "Shop owner finance view. Revenue, job income, expenses, and net profit for the period, with a verified revenue trend. Test shop data." },
      { bg: "gallery/cavite_mototech/services_current.png",   label: "Services",          alt: "Services page with a 3D customizer link and filterable service list", desc: "Public service menu with filters by service type and a direct entry into the 3D customizer." },
    ],
  },
  punchwork: {
    title: "Punchwork",
    blurb: "Attendance and time-tracking web app for a virtual-assistant company. Admins watch a live roster and run reports; employees clock in, take breaks, and review their time logs. Screens use test data.",
    url: "https://punchwork.ogm1.com",
    type: "thumbnail",
    slides: [
      { bg: "gallery/punchwork/admin_attendance.png", label: "Admin — Attendance", alt: "Admin attendance overview with clocked-in, on-break, not-clocked-in, and leave counts above a live roster", desc: "Admin home. Live counts for clocked in, on break, not clocked in, and leave requests, plus a searchable roster with each person's status and time log." },
      { bg: "gallery/punchwork/reports.png",          label: "Admin — Reports",    alt: "Attendance report table with present days, total hours, overtime, lateness, and overbreak per employee", desc: "Attendance reports by date range and department: present days, total hours, overtime, late arrivals, and overbreaks, with PDF export." },
      { bg: "gallery/punchwork/punch_clock.png",      label: "Employee — Punch Clock", alt: "Employee punch clock showing attendance time, clocked-out status, and a Clock in button", desc: "Employee home. One clock-in button, the company attendance time next to the device time, and today's worked time and breaks." },
      { bg: "gallery/punchwork/time_logs.png",        label: "Employee — Time Logs", alt: "Employee time logs listing an overnight shift with breaks and overtime", desc: "Time logs with filters. Each shift shows clock-in and clock-out, breaks, and overtime, including overnight shifts." },
    ],
  },
  dctranspo: {
    title: "D.C. Transport Services",
    blurb: "Van-rental booking platform for Cavite. OTP-verified guest bookings, Leaflet map pinning with address auto-fill, route-aware pricing across 27 distance bands, and a full admin dashboard for quotes and scheduling.",
    url: "https://dctransport.ogm1.com",
    type: "thumbnail",
    slides: [
      { bg: "gallery/dc_transpo/dashboard.png",   label: "Home",             desc: "Landing page for the platform. Pitches a single 13–15 seat executive van with custom leather, wood finish, onboard TV, and Cavite-based routes." },
      { bg: "gallery/dc_transpo/dashboard2.png",  label: "Vehicle Details",  desc: "Foton Transvan Highroof spec sheet. Lists every interior amenity — TV, speaker system, leather seats, custom roofing, wood flooring — with photo albums tabbed by exterior and interior." },
      { bg: "gallery/dc_transpo/dashboard3.png",  label: "Vehicle Photos",   desc: "Exterior photo album of the van. Customers see actual shots of the body and finish before they book." },
      { bg: "gallery/dc_transpo/dashboard4.png",  label: "Services",         desc: "Trip types and service coverage. Airport transfers, family and barkada trips, and corporate runs across Cavite, Metro Manila, Tagaytay, Batangas, Laguna, and airport routes." },
      { bg: "gallery/dc_transpo/dashboard5.png",  label: "Quote Process",    desc: "Quote flow overview. Submit route and dates, verify email so the request hits the admin queue, then receive a reviewed price by email, Messenger, call, or SMS." },
      { bg: "gallery/dc_transpo/booking.png",     label: "Booking",          desc: "Booking intro page. Explains the 3-step OTP flow and opens the 4-step trip form — Contact, Schedule, Route, and Verify." },
      { bg: "gallery/dc_transpo/booking2.png",    label: "Booking Form",     desc: "Trip details form. Full name, email, PH mobile, dates, departure time, and pickup address — with Pin on Map or Use Current Location for auto-fill." },
      { bg: "gallery/dc_transpo/loc_preview.png", label: "Location Preview", desc: "Map preview after both pins are set. Shows pickup in General Trias, Cavite and destination in Angeles, Pampanga on OpenStreetMap before submitting." },
      { bg: "gallery/dc_transpo/pin1.png",        label: "Pin on Map",       desc: "Map modal for dropping a location pin. Quick-select uses device GPS; search narrows to any place name across the Philippines." },
    ],
  },
  rmo: {
    title: "R Mo Global Diversity Solutions",
    blurb: "Marketing site for a US diversity certification consulting firm. Multi-page build covering services, blog, FAQ, team, milestones, and a contact form with captcha — deployed on Vercel.",
    url: "https://rmo-seven.vercel.app",
    type: "thumbnail",
    slides: [
      { bg: "gallery/rmo/landing_page_hero.png", label: "Home",       desc: "Landing page hero pitching diversity certification consulting, with a Learn More CTA and a logo strip of recognized certification bodies — HUBZone, WBENC, SBA 8(a), GSA, and more." },
      { bg: "gallery/rmo/blog.png",              label: "Blog",       desc: "Blog landing page. Green hero introduces the publication, then breaks content into categories — client wins, networking events, and milestone stories." },
      { bg: "gallery/rmo/faq.png",               label: "FAQ",        desc: "Frequently Asked Questions page. Topics filter by General, Certifications, and Process. Questions expand as accordions for quick scanning." },
      { bg: "gallery/rmo/history.png",           label: "Milestones", desc: "Key Milestones timeline. Tracks the firm's awards and community contributions year by year, starting from 2014 with the WBE Who Rocks award." },
      { bg: "gallery/rmo/team.png",              label: "Team",       desc: "Leadership and certification team page. Lists the CEO, advisors, and certification specialists with headshots and LinkedIn links." },
    ],
  },
};

function buildSeamlessLoop(items, spacing, animateFunc) {
  const overlap   = Math.ceil(1 / spacing);
  const startTime = items.length * spacing + 0.5;
  const loopTime  = (items.length + overlap) * spacing + 1;
  const l         = items.length + overlap * 2;
  const rawSequence  = gsap.timeline({ paused: true });
  const seamlessLoop = gsap.timeline({
    paused: true, repeat: -1,
    onRepeat() { this._time === this._dur && (this._tTime += this._dur - 0.01); },
  });
  for (let i = 0; i < l; i++) {
    const index = i % items.length;
    const time  = i * spacing;
    rawSequence.add(animateFunc(items[index]), time);
    if (i <= items.length) seamlessLoop.add("label" + i, time);
  }
  rawSequence.time(startTime);
  seamlessLoop
    .to(rawSequence, { time: loopTime, duration: loopTime - startTime, ease: "none" })
    .fromTo(rawSequence,
      { time: overlap * spacing + 1 },
      { time: startTime, duration: startTime - (overlap * spacing + 1), immediateRender: false, ease: "none" }
    );
  return seamlessLoop;
}

/* ── GSAP card-stack gallery (klori) ── */
function GsapGallery({ data, onClose }) {
  const containerRef = useRef(null);
  const dragProxyRef = useRef(null);
  const cleanupRef   = useRef(null);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    document.documentElement.dataset.galleryOpen = "1";
    return () => {
      document.body.style.overflow = "";
      delete document.documentElement.dataset.galleryOpen;
    };
  }, []);

  useEffect(() => {
    const onKey = (e) => { if (e.key === "Escape") { e.stopPropagation(); onClose(); } };
    window.addEventListener("keydown", onKey, true);
    return () => window.removeEventListener("keydown", onKey, true);
  }, [onClose]);

  useEffect(() => {
    const tid = setTimeout(() => {
      if (!gsap || !containerRef.current) return;

      const container = containerRef.current;
      const cards     = Array.from(container.querySelectorAll(".gsap-cards li"));
      const spacing   = 0.1;
      const snapTime  = gsap.utils.snap(spacing);

      gsap.set(cards, { xPercent: 300, opacity: 0, scale: 0 });

      const animateFunc = (el) => {
        const tl = gsap.timeline();
        tl.fromTo(el,
          { scale: 0, opacity: 0 },
          { scale: 1, opacity: 1, zIndex: 100, duration: 0.5, yoyo: true, repeat: 1, ease: "power1.in", immediateRender: false }
        ).fromTo(el, { xPercent: 300 }, { xPercent: -300, duration: 1, ease: "none", immediateRender: false }, 0);
        return tl;
      };

      const seamlessLoop = buildSeamlessLoop(cards, spacing, animateFunc);
      const playhead     = { offset: 0 };
      const wrapTime     = gsap.utils.wrap(0, seamlessLoop.duration());

      const scrub = gsap.to(playhead, {
        offset: 0,
        onUpdate() { seamlessLoop.time(wrapTime(playhead.offset)); },
        duration: 0.5,
        ease: "power3",
        paused: true,
      });

      const scrollToOffset = (offset) => {
        scrub.vars.offset = snapTime(offset);
        scrub.invalidate().restart();
      };

      scrollToOffset(0);

      const prevBtn = container.querySelector(".gallery-prev");
      const nextBtn = container.querySelector(".gallery-next");
      const onPrev  = () => scrollToOffset(scrub.vars.offset - spacing);
      const onNext  = () => scrollToOffset(scrub.vars.offset + spacing);
      prevBtn.addEventListener("click", onPrev);
      nextBtn.addEventListener("click", onNext);

      let wheelTO = null;
      const onWheel = (e) => {
        e.preventDefault();
        scrub.vars.offset += e.deltaY * 0.0009;
        scrub.invalidate().restart();
        clearTimeout(wheelTO);
        wheelTO = setTimeout(() => scrollToOffset(scrub.vars.offset), 120);
      };
      container.addEventListener("wheel", onWheel, { passive: false });

      const onKey = (e) => {
        if (["ArrowRight", "ArrowDown", "PageDown"].includes(e.key)) { e.preventDefault(); onNext(); }
        else if (["ArrowLeft", "ArrowUp", "PageUp"].includes(e.key)) { e.preventDefault(); onPrev(); }
      };
      window.addEventListener("keydown", onKey);

      let draggableInst = null;
      if (Draggable && dragProxyRef.current) {
        draggableInst = Draggable.create(dragProxyRef.current, {
          type: "x",
          trigger: container.querySelector(".gsap-cards"),
          onPress() { this.startOffset = scrub.vars.offset; },
          onDrag() {
            scrub.vars.offset = this.startOffset + (this.startX - this.x) * 0.001;
            scrub.invalidate().restart();
          },
          onDragEnd() { scrollToOffset(scrub.vars.offset); },
        })[0];
      }

      cleanupRef.current = () => {
        clearTimeout(wheelTO);
        prevBtn.removeEventListener("click", onPrev);
        nextBtn.removeEventListener("click", onNext);
        container.removeEventListener("wheel", onWheel);
        window.removeEventListener("keydown", onKey);
        scrub.kill();
        seamlessLoop.kill();
        draggableInst?.kill();
        gsap.killTweensOf(cards);
      };
    }, 50);

    return () => {
      clearTimeout(tid);
      cleanupRef.current?.();
      cleanupRef.current = null;
    };
  }, []);

  const repeat = Math.max(3, Math.ceil(20 / data.slides.length));
  const cards  = Array.from({ length: repeat }).flatMap(() => data.slides);

  return (
    <div className="gallery-overlay" onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <button className="gallery-close" onClick={onClose} aria-label="Close gallery">×</button>
      {data.url && (
        <a className="gallery-visit" href={data.url} target="_blank" rel="noopener noreferrer">↗ visit site</a>
      )}

      <div className="gallery-info">
        <h3 className="gallery-info-title">{data.title}</h3>
        {data.blurb && <p className="gallery-info-blurb">{data.blurb}</p>}
        <ul className="gallery-info-hints">
          <li>drag the cards</li>
          <li>scroll / mouse wheel</li>
          <li>← → arrow keys</li>
          <li>prev · next buttons</li>
        </ul>
        {data.url && (
          <a className="gallery-info-link" href={data.url} target="_blank" rel="noopener noreferrer">visit site ↗</a>
        )}
      </div>

      <div className="gsap-gallery" ref={containerRef}>
        <ul className="gsap-cards">
          {cards.map((s, i) => (
            <li key={i} style={{ backgroundImage: `url('${s.bg}')` }}>
              {(s.label || s.desc) && (
                <div className="gsap-card-caption">
                  {s.label && <span className="gsap-card-label">{s.label}</span>}
                  {s.desc  && <p className="gsap-card-desc">{s.desc}</p>}
                </div>
              )}
            </li>
          ))}
        </ul>
        <div className="gsap-actions">
          <button className="gallery-prev">◀ Prev</button>
          <button className="gallery-next">Next ▶</button>
        </div>
      </div>

      <div className="drag-proxy" ref={dragProxyRef} />
    </div>
  );
}

/* ── Thumbnail carousel gallery (cavitemototech) ── */
function ThumbnailGallery({ data, onClose }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [fullscreen, setFullscreen] = useState(false);
  const sliderRef = useRef(null);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    document.documentElement.dataset.galleryOpen = "1";
    return () => {
      document.body.style.overflow = "";
      delete document.documentElement.dataset.galleryOpen;
    };
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        if (fullscreen) { setFullscreen(false); } else { onClose(); }
      }
    };
    window.addEventListener("keydown", onKey, true);
    return () => window.removeEventListener("keydown", onKey, true);
  }, [onClose, fullscreen]);

  useEffect(() => {
    const total = data.slides.length;
    const onKey = (e) => {
      if      (e.key === "ArrowLeft")  { e.preventDefault(); setActiveIdx(i => Math.max(0, i - 1)); }
      else if (e.key === "ArrowRight") { e.preventDefault(); setActiveIdx(i => Math.min(total - 1, i + 1)); }
      else if (e.key === "Home")       { e.preventDefault(); setActiveIdx(0); }
      else if (e.key === "End")        { e.preventDefault(); setActiveIdx(total - 1); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [data.slides.length]);

  useEffect(() => {
    if (!sliderRef.current) return;
    const slider = sliderRef.current;
    const slide  = slider.children[activeIdx];
    if (!slide) return;
    slider.scrollTo({
      left: slide.offsetLeft - slider.clientWidth / 2 + slide.offsetWidth / 2,
      behavior: "smooth",
    });
  }, [activeIdx]);

  const slide   = data.slides[activeIdx];
  const isFirst = activeIdx === 0;
  const isLast  = activeIdx === data.slides.length - 1;

  return (
    <div className="gallery-overlay" onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="thumb-gallery-wrap">

        {/* Header: title · visit link · close */}
        <div className="thumb-header">
          <h3 className="thumb-gallery-title">{data.title}</h3>
          <div className="thumb-header-actions">
            {data.url && (
              <a className="thumb-visit-btn" href={data.url} target="_blank" rel="noopener noreferrer">
                ↗ visit site
              </a>
            )}
            <button className="thumb-close-btn" onClick={onClose} aria-label="Close gallery">×</button>
          </div>
        </div>

        <div className="image-thumbnail-carousel">
          <section className="image-display" onClick={() => setFullscreen(true)}>
            <div className="tgscreen">
              <img key={slide.bg} className="tg-fade" src={slide.bg} alt={slide.alt || slide.label || ""} />
            </div>
            <button type="button" className="tg-zoom-hint" aria-label={`Expand ${slide.label || "screen"}`}>⤢</button>
          </section>

          {/* Caption: label + description sits between image and thumbnails */}
          <div className="thumb-slide-info">
            {slide.label && <span className="thumb-gallery-label">{slide.label}</span>}
            {slide.desc  && <p className="thumb-gallery-desc">{slide.desc}</p>}
          </div>

          <section className="thumbnail-carousel">
            <button
              type="button"
              className="carousel__btn prev"
              aria-label="Previous slide"
              disabled={isFirst}
              onClick={() => setActiveIdx(i => Math.max(0, i - 1))}
            >
              <svg width="16" height="16" fill="currentColor" className="tg-arrow-icon" viewBox="0 0 16 16">
                <path fillRule="evenodd" d="M1 8a7 7 0 1 0 14 0A7 7 0 0 0 1 8m15 0A8 8 0 1 1 0 8a8 8 0 0 1 16 0m-4.5-.5a.5.5 0 0 1 0 1H5.707l2.147 2.146a.5.5 0 0 1-.708.708l-3-3a.5.5 0 0 1 0-.708l3-3a.5.5 0 1 1 .708.708L5.707 7.5z" />
              </svg>
            </button>
            <ul className="carousel__slider" ref={sliderRef}>
              {data.slides.map((s, i) => (
                <li key={i} className={`carousel__slide${i === activeIdx ? " active" : ""}`}>
                  <button type="button" className="tg-thumbnail" onClick={() => setActiveIdx(i)} aria-label={`Show ${s.label}`} aria-current={i === activeIdx ? "true" : undefined}>
                    <img loading="lazy" src={s.bg} alt="" />
                  </button>
                </li>
              ))}
            </ul>
            <button
              type="button"
              className="carousel__btn next"
              aria-label="Next slide"
              disabled={isLast}
              onClick={() => setActiveIdx(i => Math.min(data.slides.length - 1, i + 1))}
            >
              <svg width="16" height="16" fill="currentColor" className="tg-arrow-icon" viewBox="0 0 16 16">
                <path fillRule="evenodd" d="M1 8a7 7 0 1 0 14 0A7 7 0 0 0 1 8m15 0A8 8 0 1 1 0 8a8 8 0 0 1 16 0M4.5 7.5a.5.5 0 0 0 0 1h5.793l-2.147 2.146a.5.5 0 0 0 .708.708l3-3a.5.5 0 0 0 0-.708l-3-3a.5.5 0 1 0-.708.708L10.293 7.5z" />
              </svg>
            </button>
          </section>
        </div>
      </div>

      {fullscreen && (
        <div className="tg-fullscreen" onClick={() => setFullscreen(false)}>
          <img src={slide.bg} alt={slide.alt || slide.label || ""} />
          <button className="tg-fullscreen-close" onClick={() => setFullscreen(false)} aria-label="Close fullscreen">×</button>
        </div>
      )}
    </div>
  );
}

/* ── Router ── */
function Gallery() {
  const [slug, setSlug] = useState(null);

  useEffect(() => {
    const open = (e) => setSlug(e.detail.slug);
    window.addEventListener("open-gallery", open);
    return () => window.removeEventListener("open-gallery", open);
  }, []);

  if (!slug) return null;
  const data = GALLERY_DATA[slug];
  if (!data) return null;

  if (data.type === "thumbnail") {
    return <ThumbnailGallery data={data} onClose={() => setSlug(null)} />;
  }
  return <GsapGallery data={data} onClose={() => setSlug(null)} />;
}

export { Gallery, GALLERY_DATA };
