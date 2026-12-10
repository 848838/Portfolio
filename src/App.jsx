import { useEffect, useState, useRef, useMemo } from "react";
import Lenis from "lenis";
import { X, ArrowDown, ArrowUp, ArrowUpRight, ArrowLeft, ArrowRight, Lock } from "lucide-react";
import resumeFile from './assets/Shubham_Jha_Resume_Nov-15-26.pdf';

// existing assets in your project
import graphic1 from './assets/Holi.png';
import graphic2 from './assets/PhoneCall.png';
import graphic3 from './assets/Quote.png';
import graphic4 from './assets/Selling.png';
import graphic5 from './assets/Messi.png';
import graphic6 from './assets/Heaven_Logo.png';
import graphic7 from './assets/X69_logo.png';
import imgReserveLogo from './assets/MasterLogo_Reserve.png';
import imgClubIconLogo from './assets/CIBD-Logo.png';

// images that used to be inline base64 — now real files in src/assets
import imgLostDirection from './assets/lost-direction.jpg';
import imgTimeToTravel from './assets/time-to-travel.jpg';
import imgSingapore from './assets/singapore.jpg';
import imgTraveler from './assets/traveler.jpg';
import imgTeaBreak from './assets/tea-break.jpg';
import imgGulamAli from './assets/gulam-ali.jpg';
import imgWildBag from './assets/wild-bag.jpg';
import imgCokeSprite from './assets/coke-sprite.jpg';
import imgBanner32 from './assets/banner32.png';
import imgLog1 from './assets/log1.jpg';
import imgRoadMapWhatToKnow2 from './assets/road-map-what-to-know2.jpg';
import imgChatrixLogo from './assets/chatrix-logo.png';
import imgVynqLogo from './assets/vynq-logo.png';
import imgZyppLogo from './assets/zypp-logo.png';
import imgEmailCampaigns from './assets/email-campaigns.jpg';
import imgBrandSocial from './assets/brand-social.jpg';
import imgCmsSeo from './assets/cms-seo.jpg';
import imgGoSwiftLogo from './assets/go-swift-logo.png';
export { imgEmailCampaigns, imgBrandSocial, imgCmsSeo };

const portfolioData = {
  name: "Shubham Jha",
  title: "Graphic Designer & Full-Stack Developer",
  tagline: "Building digital products through design, development, and strategy.",
 about:
  "Graphic Designer with 2+ years at GMS Group, also building websites, iOS/Android apps, and CRM/CMS admin dashboards using React JS, React Native, Node JS, and Salesforce integrations. Combines design skills in Figma, Photoshop, and Tilda with marketing expertise in SFMC, Mailchimp, and SEO to deliver products that look good and work well.",
  location: "New Delhi, India",
devProjects: [
  {
  id: "d-reserve",
  title: "The Reserve",
  category: "Mobile App",
  medium: "iOS / Android · Salesforce",
  desc: "Hotel membership loyalty app for iOS and Android, with CRM/CMS dashboards and Salesforce integration.",
  link: "",
  image: imgReserveLogo, 
  isRecent: true,
  status: "completed",
},
{
  id: "d-clubicon",
  title: "The Club Icon Bangladesh",
  category: "Mobile App",
  medium: "iOS / Android · Salesforce",
  desc: "Hotel membership loyalty app for iOS and Android, with CRM/CMS dashboards and Salesforce integration.",
  link: "",
  image: imgClubIconLogo, 
  isRecent: true,
  status: "completed",
},
    {
      id: "s2",
      title: "Brand & Social",
      category: "Visual Design",
      medium: "Branding · Social",
      desc: "Branding systems, social media creatives, advertising banners, and marketing collateral for digital campaigns.",
      image: imgBrandSocial,
      link: "https://www.behance.net/knowledgeworld11",
      isRecent: true,        // shows "Recent Work" badge
      status: "completed",   // "in-progress" | "completed"
    },
    {
      id: "s3",
      title: "CMS & SEO",
      category: "Web Management",
      medium: "CMS · SEO",
      desc: "Website content managed through CMS platforms with SEO best practices implemented to improve search visibility and user engagement.",
      link: "",
      image: imgCmsSeo,
      isRecent: true,
      status: "completed",
    },
    {
      id: "d1",
      title: "Chatrix",
      category: "Mobile App",
      medium: "React Native",
      desc: "Cross-platform real-time messaging application featuring end-to-end encryption, authentication, media sharing, and live communication.",
      link: "https://www.linkedin.com/feed/update/urn:li:activity:7293975144035729408/",
      image: imgChatrixLogo,
      isRecent: true,
      status: "completed",
    },
    {
      id: "s4",
      title: "Triphive Adventures",
      category: "Web Design",
      medium: "Brand Identity",
      desc: "Brand identity, promotional creatives, and digital assets developed to strengthen online presence and customer engagement.",
      link: "https://triphiveadventures.vercel.app/",
      status: "completed",
    },
    {
      id: "d2",
      title: "VYNQ",
      category: "Mobile App",
      medium: "React Native",
      desc: "Modern social communication platform built with React Native, focused on real-time interactions and seamless user experience.",
      link: "https://www.linkedin.com/feed/update/urn:li:activity:7472915351580823552/",
      image: imgVynqLogo,
      isRecent: true,
      status: "completed",
    },
    {
      id: "d3",
      title: "Zypp",
      category: "Mobile App",
      medium: "iOS / Android",
      desc: "Modern social communication platform built with React Native, focused on real-time interactions and seamless user experience.",
      link: "",
      image: imgZyppLogo,
      status: "completed",
    },
    {
      id: "d4",
      title: "GoSwift",
      category: "Mobile App",
      medium: "React Native · Node.js · Socket.IO",
      desc: "A full-stack Uber-clone featuring real-time ride matching, GPS tracking, OTP auth, captain verification, and an admin analytics dashboard.",
      link: "https://github.com/848838/GoSwift",
      image: imgGoSwiftLogo,
      isRecent: true,
      status: "completed",
    },
    {
      id: "d5",
      title: "Movie Browser",
      category: "Web App",
      medium: "React · Node.js",
      desc: "A full-stack movie browsing web app with real-time trending-movie tracking.",
      link: "https://movie-universe-one.vercel.app/",
      isRecent: true,
      status: "completed",
    },
    {
      id: "d6",
      title: "Instagram Clone",
      category: "Full Stack App",
      medium: "React · Node.js",
      desc: "Full-stack social media application featuring authentication, feeds, stories, user profiles, and real-time engagement features.",
      link: "https://www.linkedin.com/feed/update/urn:li:activity:7263129719687061504/?originTrackingId=EDzKLDxuQK6sr21GJpLpkg%3D%3D",
      isRecent: true,
      status: "completed",
    },
    {
      id: "d7",
      title: "Zomato Clone",
      category: "iOS App",
      medium: "iOS",
      desc: "Mobile food ordering platform with restaurant discovery, menu browsing, cart management, and seamless ordering workflows.",
      link: "https://www.linkedin.com/feed/update/urn:li:activity:7282757764383186944/",
      status: "completed",
    },
    {
  id: "d8",
  title: "Company CRM & CMS Dashboards",
  category: "Web App",
  medium: "React JS · Node JS",
  desc: "CRM, CMS, and admin dashboards built at GMS Group to manage content, users, and operations.",
  link: "",
  status: "completed",
},
  ],
  designProjects: [
         {
      id: "s12423d",
      title: "FatherhoodX69",
      category: "LOGO DESIGN • BRAND IDENTITY",
      medium: "Esports Logo • Gaming Brand",
      desc: "A bold esports-inspired logo designed for FatherhoodX69, featuring sharp geometric forms and a modern monogram that communicates strength, confidence, and competitive spirit. The layered blue gradients and angular construction create a memorable identity optimized for gaming, streaming, and digital branding.",
      link: "",
      image: graphic7,
      isRecent: true,        // top 3 recent work
    },
         {
      id: "s113224d",
      title: "Heaven",
      category: "LOGO DESIGN • VISUAL IDENTITY",
      medium: "Photoshop · Composite",
      desc: "A sleek geometric monogram crafted to represent Heaven through clean architectural forms and metallic finishes. The silver and gold palette conveys sophistication, prestige, and innovation while maintaining a bold visual presence across both digital and print applications.",
      link: "",
      image: graphic6,
      isRecent: true,        // top 3 recent work
    },
      {
      id: "s124d",
      title: "The GOAT's Legacy",
      category: "Sports Poster • Digital Illustration",
      medium: "Photoshop · Composite",
      desc: "A cinematic tribute to Lionel Messi, combining bold typography, dynamic composition, and dramatic stadium lighting to celebrate one of football's greatest icons. Designed to evoke passion, energy, and the unforgettable moments that define his legacy.",
      link: "",
      image: graphic5,
      isRecent: true,        // top 3 recent work
    },
    {
      id: "s22323",
      title: "Selling, Solved",
      category: "Design · Social Post",
      medium: "Photoshop · Composite",
      desc: "A playful 3D illustration reframing sales as creative problem-solving — a hand snapping puzzle pieces together against a rising growth-chart backdrop, paired with a bold typographic callout.",
      link: "",
      image: graphic4,
      isRecent: true,        // top 3 recent work
    },
    {
      id: "s223",
      title: "Make the Call",
      category: "Design · Motivational",
      medium: "Photoshop · Composite",
      desc: "A bold quote graphic pairing a vintage red telephone with a punchy call-to-action — encouraging sales reps to take initiative rather than wait for the perfect opportunity to reach out.",
      link: "",
      image: graphic2,
      isRecent: true,        // top 3 recent work
    },
    {
      id: "s21",
      title: "Build. Break. Repeat.",
      category: "Design · Typography",
      medium: "Photoshop · Composite",
      desc: "A bold, color-blocked typography poster built around a stacked word composition — mixing serif and condensed sans styles in a warm retro palette to deliver a punchy fitness mantra.",
      link: "",
      image: graphic3,
  
    },
    {
      id: "s20",
      title: "Happy Holi",
      category: "Design · Festive Greeting",
      medium: "Photoshop · Composite",
      desc: "A vibrant Holi greeting graphic featuring hand-painted color splashes, festive pots of gulal, and traditional pichkari, wrapped around a warm seasonal message of joy and togetherness.",
      link: "",
      image: graphic1,
      isRecent: false,       

    },
    {
      id: "s0",
      title: "Lost in the Right Direction",
      category: "Social Ad Creative",
      medium: "Photoshop · Composite",
      desc: "Travel-brand social creative built around a surreal double-exposure composite — a backpacker scanning the horizon atop a floating island of skyline and jungle — paired with a confident 'less than 1 year' guarantee callout.",
      link: "",
      image: imgLostDirection,
      isRecent: false,        
    },
    {
      id: "s230",
      title: "BGMI. Esport Poster",
      category: "Social Ad Creative",
      medium: "Photoshop · Composite",
      desc: "",
      link: "",
      image: imgRoadMapWhatToKnow2,
    },
    {
      id: "s30",
      title: "Logo Design",
      category: "Social Ad Creative",
      medium: "Photoshop · Composite",
      desc: "Travel-brand social creative built around a surreal double-exposure composite — a backpacker scanning the horizon atop a floating island of skyline and jungle — paired with a confident 'less than 1 year' guarantee callout.",
      link: "",
      image: imgLog1,
      isRecent: false,        // top 3 recent work

    },
    {
      id: "s5",
      title: "It's Time to Travel",
      category: "Social Ad Creative",
      medium: "Photoshop · Composite",
      desc: "Double-exposure travel promotion blending a traveler's silhouette with forest and church imagery, built around a bold two-tone headline and a 50% off call-to-action.",
      link: "",
      image: imgTimeToTravel,
      isRecent: false,        // top 3 recent work

    },
    {
      id: "s6",
      title: "Singapore Awaits",
      category: "Travel Poster",
      medium: "Photoshop · Typography",
      desc: "Destination campaign poster for Singapore, layering oversized reflective type over the Marina Bay Sands skyline at sunset with tiered pricing and booking details.",
      link: "",
      image: imgSingapore,
    },
    {
      id: "s7",
      title: "I'm Just a Traveler",
      category: "Social Ad Creative",
      medium: "Photoshop · Typography",
      desc: "Minimal cutout-style creative pairing a candid walking portrait with oversized stacked type for a clean, editorial travel-brand statement.",
      link: "",
      image: imgTraveler,
    },
    {
      id: "s8",
      title: "Tea Break",
      category: "Brand Creative",
      medium: "Photoshop · Composite",
      desc: "A cup of chai composited over an aerial shot of dense city traffic, with bold knockout typography threading through the cup for a striking everyday-ritual visual.",
      link: "",
      image: imgTeaBreak,
    },
    {
      id: "s9",
      title: "Gulam Ali — The Legend",
      category: "Music Promo",
      medium: "Photoshop · Typography",
      desc: "Tribute-style promotional layout for ghazal legend Gulam Ali, using photo-filled display type, an editorial band, and streaming call-to-action for a Spotify feature.",
      link: "",
      image: imgGulamAli,
    },
    {
      id: "s10",
      title: "Wild Bag",
      category: "Product Ad",
      medium: "Photoshop · Product Retouch",
      desc: "E-commerce product creative for a leather shoulder bag, with clean studio retouching, a rounded headline card, and a direct order call-to-action.",
      link: "",
      image: imgWildBag,
    },
    {
      id: "s11",
      title: "Coke Sprite",
      category: "Beverage Ad",
      medium: "Photoshop · Product Retouch",
      desc: "Citrus-forward energy drink creative built around a condensation-covered can, layered mirrored headline type, and fresh orange-slice styling.",
      link: "",
      image: imgCokeSprite,
    },
    {
      id: "s1",
      title: "Email Campaigns",
      category: "Marketing",
      medium: "SFMC · Mailchimp",
      desc: "High-performing email marketing campaigns using Salesforce Marketing Cloud and Mailchimp, including automation, audience segmentation, and performance optimization.",
      link: "",
      image: imgEmailCampaigns,
    },
  ],
};


const allProjects = [
  ...portfolioData.devProjects.map((p) => ({ ...p, group: "dev" })),
  ...portfolioData.designProjects.map((p) => ({ ...p, group: "design" })),
];

const SKILLS = {
  Build: ["React JS", "Next.js", "React Native", "Node.js", "Express.js", "MongoDB", "MySQL", "Firebase"],
  Grow: ["Salesforce", "SFMC", "Mailchimp", "SEO"],
  Design: ["Figma", "Photoshop", "Tilda"],
};
const MARQUEE_A = ["Graphic Design", "React", "Brand Identity", "React Native", "Social Creatives", "Node.js", "Salesforce"];
const MARQUEE_B = ["Figma", "Next.js", "Photoshop", "SFMC", "CRM Dashboards", "SEO", "iOS & Android"];

/* ============================== helpers ============================== */

const mouse = { x: 0, y: 0 };
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const lerp = (a, b, t) => a + (b - a) * t;
const pad = (n) => String(n).padStart(2, "0");
const isTouch = () =>
  typeof window !== "undefined" && window.matchMedia("(hover: none), (pointer: coarse)").matches;
const prefersReduced = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- deterministic generated art, used when a project has no image ---------- */

const palettes = [
  ["#FF4A1C", "#FFB870", "#1A1418"],
  ["#8C7CF0", "#4ADEDE", "#14121F"],
  ["#FFB870", "#FF4A1C", "#1F1512"],
  ["#4ADEDE", "#8C7CF0", "#0F1A1D"],
  ["#FF9C6B", "#FF6BA8", "#1A1216"],
  ["#7CF0C4", "#8C7CF0", "#101A17"],
];
function hashStr(s) {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
  return h;
}

function ArtCanvas({ id, title }) {
  const h = hashStr(id + title);
  const pal = palettes[h % palettes.length];
  const a = h % 100, b = (h >> 3) % 100, c = (h >> 6) % 100;
  const rot = (h % 60) - 30;
  const shape = h % 3;
  return (
    <svg viewBox="0 0 400 300" style={{ width: "100%", height: "100%", display: "block" }} preserveAspectRatio="xMidYMid slice">
      <defs>
        <radialGradient id={`g1-${id}`} cx={`${a}%`} cy={`${b}%`} r="80%">
          <stop offset="0%" stopColor={pal[0]} stopOpacity="0.95" />
          <stop offset="100%" stopColor={pal[2]} stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`g2-${id}`} cx={`${c}%`} cy={`${100 - a}%`} r="70%">
          <stop offset="0%" stopColor={pal[1]} stopOpacity="0.8" />
          <stop offset="100%" stopColor={pal[2]} stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="400" height="300" fill={pal[2]} />
      <rect width="400" height="300" fill={`url(#g1-${id})`} />
      <rect width="400" height="300" fill={`url(#g2-${id})`} />
      <g opacity="0.55" transform={`rotate(${rot} 200 150)`} fill="none" stroke={pal[1]} strokeWidth="1">
        {shape === 0 && <circle cx={200 + (a - 50)} cy={150 + (b - 50)} r={70 + (c % 40)} />}
        {shape === 1 && <rect x={120 - a / 3} y={90 - b / 3} width="160" height="160" />}
        {shape === 2 && <polygon points={`200,${90 - c / 3} 310,210 90,210`} />}
      </g>
    </svg>
  );
}

function ProjectVisual({ project, fit = "cover" }) {
  if (project.image) {
    return (
      <img
        src={project.image}
        alt={project.title}
        loading="lazy"
        decoding="async"
        draggable="false"
        style={{ width: "100%", height: "100%", objectFit: fit, display: "block" }}
      />
    );
  }
  return <ArtCanvas id={project.id} title={project.title} />;
}

/* ============================== interaction bits ============================== */

/* Custom cursor: dot + lagging ring. Modes come from [data-cursor] on any element
   (view | link), anchors/buttons automatically become "link". */
function Cursor() {
  const dot = useRef(null);
  const ring = useRef(null);
  const label = useRef(null);

  useEffect(() => {
    if (isTouch()) return;
    document.body.classList.add("has-cursor");
    let x = window.innerWidth / 2, y = window.innerHeight / 2, rx = x, ry = y, raf, shown = false;

    const show = () => {
      if (shown) return;
      shown = true;
      dot.current?.classList.add("show");
      ring.current?.classList.add("show");
    };
    const onMove = (e) => {
      x = mouse.x = e.clientX;
      y = mouse.y = e.clientY;
      show();
    };
    const onOver = (e) => {
      const el = e.target.closest?.("[data-cursor], a, button");
      let mode = "";
      if (el) mode = el.dataset?.cursor || "link";
      ring.current.dataset.mode = mode;
      label.current.textContent = el?.dataset?.cursorText || (mode === "view" ? "View" : "");
    };
    const onDown = () => ring.current?.classList.add("down");
    const onUp = () => ring.current?.classList.remove("down");
    const onLeave = () => { dot.current?.classList.remove("show"); ring.current?.classList.remove("show"); shown = false; };

    const tick = () => {
      rx = lerp(rx, x, 0.17);
      ry = lerp(ry, y, 0.17);
      if (dot.current) dot.current.style.transform = `translate3d(${x}px,${y}px,0) translate(-50%,-50%)`;
      if (ring.current) ring.current.style.transform = `translate3d(${rx}px,${ry}px,0) translate(-50%,-50%)`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseover", onOver);
    window.addEventListener("mousedown", onDown);
    window.addEventListener("mouseup", onUp);
    document.documentElement.addEventListener("mouseleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      document.body.classList.remove("has-cursor");
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseover", onOver);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
      document.documentElement.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <>
      <div className="cur-dot" ref={dot} />
      <div className="cur-ring" ref={ring} data-mode="">
        <div className="cur-ring-in"><span ref={label} /></div>
      </div>
    </>
  );
}

/* Elements pull toward the pointer a little */
function Magnetic({ children, strength = 0.35 }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || isTouch()) return;
    const mv = (e) => {
      const r = el.getBoundingClientRect();
      el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * strength}px, ${(e.clientY - r.top - r.height / 2) * strength}px)`;
    };
    const lv = () => { el.style.transform = ""; };
    el.addEventListener("mousemove", mv);
    el.addEventListener("mouseleave", lv);
    return () => { el.removeEventListener("mousemove", mv); el.removeEventListener("mouseleave", lv); };
  }, [strength]);
  return <span ref={ref} className="mag">{children}</span>;
}

/* Fade/slide in once when scrolled into view */
function Reveal({ children, delay = 0, className = "", as: Tag = "div", ...rest }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { el.classList.add("in"); io.disconnect(); } },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <Tag ref={ref} className={`reveal ${className}`} style={{ "--d": `${delay}ms` }} {...rest}>
      {children}
    </Tag>
  );
}

/* Words light up as the block scrolls through the viewport */
function Statement({ text }) {
  const ref = useRef(null);
  const words = useMemo(() => text.split(" "), [text]);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const spans = Array.from(el.querySelectorAll(".w"));
    let last = -1, ticking = false;
    const update = () => {
      ticking = false;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = clamp((vh * 0.82 - r.top) / (r.height + vh * 0.25), 0, 1);
      const n = Math.round(p * spans.length);
      if (n === last) return;
      last = n;
      spans.forEach((s, i) => s.classList.toggle("lit", i < n));
    };
    const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); };
  }, [words]);
  return (
    <p className="statement" ref={ref}>
      {words.map((w, i) => {
        const em = w.startsWith("*");
        return (
          <span key={i} className={`w ${em ? "em" : ""}`}>
            {em ? w.replace(/\*/g, "") : w}{" "}
          </span>
        );
      })}
    </p>
  );
}

function Clock() {
  const fmt = () =>
    new Date().toLocaleTimeString("en-IN", { timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit", hour12: true });
  const [t, setT] = useState(fmt);
  useEffect(() => {
    const id = setInterval(() => setT(fmt()), 20000);
    return () => clearInterval(id);
  }, []);
  return <>{t}</>;
}

function Marquee({ items, reverse = false }) {
  const set = (
    <div className="mq-set">
      {items.map((t, i) => (
        <span key={t} className="mq-item">
          <span className={i % 2 ? "mq-outline" : ""}>{t}</span>
          <i>✦</i>
        </span>
      ))}
    </div>
  );
  return (
    <div className={`marquee ${reverse ? "rev" : ""}`}>
      <div className="mq-track">
        {set}
        <div aria-hidden="true" style={{ display: "contents" }}>{set}</div>
      </div>
    </div>
  );
}

/* Hero line: every letter slides up out of a mask */
function Line({ text, base = 0, className = "" }) {
  return (
    <span className={`hline ${className}`}>
      {text.split("").map((ch, i) => (
        <span key={i} className="hl" style={{ "--i": base + i }}>{ch}</span>
      ))}
    </span>
  );
}

/* ============================== loader ============================== */

function Loader({ onReveal }) {
  const cb = useRef(onReveal);
  cb.current = onReveal;
  const [n, setN] = useState(0);
  const [out, setOut] = useState(false);
  const [gone, setGone] = useState(false);
  useEffect(() => {
    const dur = prefersReduced() ? 1 : 1500;
    const t0 = performance.now();
    let raf, t1, t2;
    const tick = (t) => {
      const p = clamp((t - t0) / dur, 0, 1);
      setN(Math.round((1 - Math.pow(1 - p, 3)) * 100));
      if (p < 1) raf = requestAnimationFrame(tick);
      else {
        setOut(true);
        t1 = setTimeout(() => cb.current(), 350);
        t2 = setTimeout(() => setGone(true), 1200);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(raf); clearTimeout(t1); clearTimeout(t2); };
  }, []);
  if (gone) return null;
  return (
    <div className={`loader ${out ? "out" : ""}`}>
      <div className="loader-top mono"><span>Shubham Jha</span><span>Portfolio — 2026</span></div>
      <div className="loader-n">{pad(n).padStart(3, "0")}</div>
      <div className="loader-bar"><i style={{ transform: `scaleX(${n / 100})` }} /></div>
    </div>
  );
}

/* ============================== work ============================== */

function Preview({ project }) {
  const wrap = useRef(null);
  const [shown, setShown] = useState(null);
  useEffect(() => { if (project) setShown(project); }, [project]);
  useEffect(() => {
    if (isTouch()) return;
    let x = mouse.x, y = mouse.y, raf;
    const tick = () => {
      const nx = lerp(x, mouse.x, 0.14), ny = lerp(y, mouse.y, 0.14);
      const rot = clamp((mouse.x - nx) * 0.06, -10, 10);
      x = nx; y = ny;
      if (wrap.current) wrap.current.style.transform = `translate3d(${x}px,${y}px,0) translate(-50%,-50%) rotate(${rot}deg)`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);
  return (
    <div className={`pv ${project ? "on" : ""}`} ref={wrap} aria-hidden="true">
      <div className="pv-in">{shown && <ProjectVisual project={shown} />}</div>
    </div>
  );
}

function WorkRow({ p, i, onOpen, onHover }) {
  return (
    <Reveal
      as="li"
      className="wrow"
      delay={Math.min(i, 5) * 50}
      data-cursor="view"
      tabIndex={0}
      role="button"
      onMouseEnter={() => onHover(p)}
      onClick={() => onOpen(i)}
      onKeyDown={(e) => e.key === "Enter" && onOpen(i)}
    >
      <span className="wr-no mono">{pad(i + 1)}</span>
      <h3 className="wr-title">{p.title}</h3>
      <span className="wr-cat mono">{p.category}</span>
      <span className="wr-med mono">{p.medium}</span>
      <span className="wr-arrow"><ArrowUpRight size={26} strokeWidth={1.5} /></span>
      <span className="wr-thumb"><ProjectVisual project={p} /></span>
    </Reveal>
  );
}

function WorkCard({ p, i, onOpen }) {
  return (
    <Reveal
      className="gcard"
      delay={(i % 3) * 90}
      data-cursor="view"
      tabIndex={0}
      role="button"
      onClick={() => onOpen(i)}
      onKeyDown={(e) => e.key === "Enter" && onOpen(i)}
    >
      <div className="gc-img">
        <ProjectVisual project={p} />
        {p.isRecent && <span className="gc-tag mono">Recent</span>}
      </div>
      <div className="gc-meta">
        <span className="mono gc-no">{pad(i + 1)}</span>
        <div>
          <h3 className="gc-title">{p.title}</h3>
          <p className="gc-sub mono">{p.medium}</p>
        </div>
      </div>
    </Reveal>
  );
}

function Detail({ items, index, onClose, onNav }) {
  const [out, setOut] = useState(false);
  const p = items[index];
  const close = () => { setOut(true); setTimeout(onClose, 480); };

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") onNav(1);
      if (e.key === "ArrowLeft") onNav(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const prev = items[(index - 1 + items.length) % items.length];
  const next = items[(index + 1) % items.length];

  return (
    <div className={`dt ${out ? "out" : ""}`} role="dialog" aria-modal="true" aria-label={p.title}>
      <div className="dt-panel" data-lenis-prevent>
        <div className="dt-bar mono">
          <span>{pad(index + 1)} / {pad(items.length)}</span>
          <button className="dt-close mono" onClick={close}>Close <X size={16} /></button>
        </div>

        <div className="dt-media" key={`m-${p.id}`}>
          <ProjectVisual project={p} fit="contain" />
        </div>

        <div className="dt-info" key={`i-${p.id}`}>
          <span className="dt-eyebrow mono">{p.medium}</span>
          <h3 className="dt-title">{p.title}</h3>
          <span className="dt-cat mono">{p.category}</span>
          {p.desc && <p className="dt-desc">{p.desc}</p>}
          {p.link ? (
            <a href={p.link} target="_blank" rel="noreferrer" className="btn btn-accent">
              <span>Visit project</span><span className="ic"><ArrowUpRight size={16} /></span>
            </a>
          ) : (
            <span className="dt-private mono"><Lock size={13} /> Private / internal work</span>
          )}
          <div className="dt-nav">
            <button onClick={() => onNav(-1)} className="dt-navbtn"><ArrowLeft size={18} /><span><em className="mono">Prev</em>{prev.title}</span></button>
            <button onClick={() => onNav(1)} className="dt-navbtn right"><span><em className="mono">Next</em>{next.title}</span><ArrowRight size={18} /></button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================== page ============================== */

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400;12..96,500;12..96,600;12..96,700;12..96,800&family=Instrument+Serif:ital@0;1&family=DM+Mono:wght@400;500&display=swap');

*{ margin:0; padding:0; box-sizing:border-box; }
html.lenis, html.lenis body{ height:auto; }
.lenis.lenis-smooth{ scroll-behavior:auto !important; }
.lenis.lenis-stopped{ overflow:hidden; }
body{ background:#ECE8DF; -webkit-font-smoothing:antialiased; display:block !important; place-items:normal !important; min-width:0 !important; margin:0 !important; }
/* neutralise Vite starter styles (index.css / App.css) */
#root{ width:auto !important; max-width:none !important; margin:0 !important; padding:0 !important; border:none !important; text-align:left !important; display:block !important; min-height:0 !important; justify-self:stretch !important; flex:none !important; }
::selection{ background:#FF4A1C; color:#0E0E0E; }
a{ color:inherit; text-decoration:none; }
button{ font:inherit; color:inherit; background:none; border:none; cursor:pointer; }
img{ user-select:none; -webkit-user-drag:none; }
body.has-cursor, body.has-cursor *{ cursor:none !important; }
.sj, .sj *{ text-align:left; }
.sj .dt-navbtn.right{ text-align:right; }
.sj{
  --paper:#ECE8DF; --ink:#0E0E0E; --accent:#FF4A1C;
  --line:rgba(14,14,14,.16); --mute:rgba(14,14,14,.6);
  --ease:cubic-bezier(.16,1,.3,1); --ease2:cubic-bezier(.76,0,.24,1);
  font-family:'Bricolage Grotesque', system-ui, sans-serif;
  background:var(--paper); color:var(--ink); overflow-x:clip; text-align:left;
}
.sj h1, .sj h2, .sj h3, .sj h4{ color:inherit; margin:0; font-family:inherit; text-align:inherit; }
.sj .mono{ font-family:'DM Mono', ui-monospace, monospace; font-size:12px; letter-spacing:.04em; text-transform:uppercase; }
.sj .serif{ font-family:'Instrument Serif', serif; font-style:italic; font-weight:400; }

/* ---------- grain ---------- */
.grain{ position:fixed; inset:0; z-index:400; pointer-events:none; opacity:.07; mix-blend-mode:multiply; contain:strict;
  background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='140' height='140'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E"); }

/* ---------- cursor ---------- */
.cur-dot, .cur-ring{ position:fixed; left:0; top:0; z-index:9999; pointer-events:none; opacity:0; transition:opacity .3s; display:none; }
body.has-cursor .cur-dot, body.has-cursor .cur-ring{ display:block; }
.cur-dot.show, .cur-ring.show{ opacity:1; }
.cur-dot{ width:8px; height:8px; border-radius:50%; background:#fff; mix-blend-mode:difference; transition:opacity .3s, width .3s, height .3s; }
.cur-ring{ mix-blend-mode:difference; }
.cur-ring-in{ width:44px; height:44px; border:1.5px solid #fff; border-radius:50%; display:grid; place-items:center;
  transition:width .55s var(--ease), height .55s var(--ease), background .3s, border-color .3s, transform .25s; }
.cur-ring-in span{ font-family:'DM Mono', monospace; font-size:11px; letter-spacing:.08em; text-transform:uppercase; color:#0E0E0E; opacity:0; transition:opacity .25s; }
.cur-ring[data-mode="link"] .cur-ring-in{ width:76px; height:76px; background:#fff; border-color:#fff; }
.cur-ring[data-mode="view"]{ mix-blend-mode:normal; }
.cur-ring[data-mode="view"] .cur-ring-in{ width:104px; height:104px; background:var(--accent); border-color:var(--accent); }
.cur-ring[data-mode="view"] .cur-ring-in span{ opacity:1; }
.cur-ring.down .cur-ring-in{ transform:scale(.82); }

/* ---------- loader ---------- */
.loader{ position:fixed; inset:0; z-index:1000; background:var(--ink); color:var(--paper); display:flex; flex-direction:column; justify-content:space-between; padding:2rem;
  transition:transform 1s var(--ease2); }
.loader.out{ transform:translateY(-100%); }
.loader-top{ display:flex; justify-content:space-between; opacity:.7; }
.loader-n{ align-self:center; text-align:center; font-size:clamp(7rem,28vw,26rem); font-weight:700; letter-spacing:-.06em; line-height:.8; font-variant-numeric:tabular-nums; color:var(--accent); }
.loader-bar{ height:2px; background:rgba(236,232,223,.18); }
.loader-bar i{ display:block; height:100%; background:var(--paper); transform-origin:0 50%; }

/* ---------- nav ---------- */
.nav{ position:fixed; top:0; left:0; right:0; z-index:300; display:flex; justify-content:space-between; align-items:center; padding:1.4rem 2rem; color:var(--ink); transition:color .45s ease; }
.nav.light{ color:var(--paper); }
.nav-logo{ font-weight:700; font-size:1.25rem; letter-spacing:-.04em; display:flex; align-items:center; gap:.5rem; }
.nav-logo i{ width:9px; height:9px; border-radius:50%; background:currentColor; display:inline-block; }
.nav-links{ display:flex; gap:2.2rem; }
.nav-links a{ position:relative; padding:4px 0; }
.nav-links a::after{ content:""; position:absolute; left:0; right:0; bottom:0; height:1px; background:currentColor; transform:scaleX(0); transform-origin:100% 50%; transition:transform .5s var(--ease); }
.nav-links a:hover::after{ transform:scaleX(1); transform-origin:0 50%; }
.mag{ display:inline-block; transition:transform .6s var(--ease); }

/* ---------- buttons ---------- */
.btn{ position:relative; overflow:hidden; display:inline-flex; align-items:center; gap:.9rem; padding:.45rem .45rem .45rem 1.4rem; border-radius:999px; border:1.5px solid var(--ink); font-size:14px; font-weight:500; letter-spacing:-.01em; isolation:isolate; transition:color .5s var(--ease); }
.btn .ic{ width:34px; height:34px; border-radius:50%; display:grid; place-items:center; background:var(--ink); color:var(--paper); transition:transform .6s var(--ease), background .4s, color .4s; }
.btn:hover .ic{ background:var(--paper); color:var(--ink); transform:rotate(45deg); }
.btn-solid .ic{ background:var(--accent); color:var(--ink); }
.btn-solid:hover .ic{ background:var(--ink); color:var(--accent); }
.btn-accent .ic{ background:var(--ink); color:var(--accent); }
.btn-accent{ background:var(--accent); border-color:var(--accent); color:var(--ink); width:fit-content; }
.btn-accent::before{ background:var(--ink); }
.btn-accent:hover{ color:var(--paper); }

/* ---------- hero ---------- */
.hero{ position:relative; min-height:100svh; padding:6.5rem 2rem 2rem; display:flex; flex-direction:column; justify-content:space-between; }
.hero-meta{ display:flex; justify-content:space-between; gap:1rem; color:var(--mute); }
.title-wrap{ position:relative; margin:2rem 0 1rem; will-change:transform; }
.hero-title{ display:flex; flex-wrap:wrap; justify-content:center; align-items:baseline; column-gap:.2em; font-size:clamp(2.8rem,9.5vw,8.5rem); line-height:.92; letter-spacing:-.05em; font-weight:700; text-transform:uppercase; color:var(--ink); margin:2.4rem 0 2.2rem; will-change:transform; }
.hline{ display:block; overflow:hidden; padding:.08em 0 .16em; margin-bottom:-.1em; }
.hl{ display:inline-block; transform:translateY(112%) rotate(4deg); transform-origin:0 100%; transition:transform 1.2s var(--ease); transition-delay:calc(var(--i) * 55ms + .1s); }
.sj.ready .hl{ transform:none; }
.hline.jha{ font-family:'Instrument Serif', serif; font-style:italic; font-weight:400; text-transform:none; letter-spacing:-.02em; color:var(--accent); font-size:1.05em; }
.hero-bottom{ display:flex; justify-content:space-between; align-items:flex-end; gap:2rem 3rem; flex-wrap:wrap; }
.hero-tag{ font-size:clamp(1.1rem,1.5vw,1.35rem); line-height:1.35; letter-spacing:-.02em; font-weight:500; max-width:30ch; }
.hero-tag .serif{ color:var(--accent); font-size:1.12em; }
.hero-ctas{ display:flex; gap:.7rem; flex-wrap:wrap; }
.hero-foot{ display:flex; justify-content:space-between; align-items:center; padding-top:1.5rem; border-top:1px solid var(--line); color:var(--mute); margin-top:1.5rem; }
.chips{ display:flex; gap:.5rem; flex-wrap:wrap; }
.chip{ border:1px solid var(--line); padding:7px 14px; border-radius:999px; color:var(--ink); }
.scrolldown{ display:flex; align-items:center; gap:.6rem; }
.scrolldown svg{ animation:bob 2s var(--ease) infinite; }
@keyframes bob{ 0%,100%{ transform:translateY(-2px); } 50%{ transform:translateY(5px); } }
.spin{ position:absolute; right:2rem; top:8.5rem; width:clamp(90px,11vw,150px); animation:rot 18s linear infinite; }
.spin text{ font-family:'DM Mono', monospace; font-size:10.5px; letter-spacing:.08em; fill:var(--ink); text-transform:uppercase; }
@keyframes rot{ to{ transform:rotate(360deg); } }

.rise{ opacity:0; transform:translateY(26px); transition:opacity 1s var(--ease), transform 1s var(--ease); transition-delay:var(--d,0s); }
.sj.ready .rise{ opacity:1; transform:none; }

/* ---------- marquee ---------- */
.marquees{ padding:3rem 0; border-block:1px solid var(--line); display:flex; flex-direction:column; gap:.4rem; overflow:hidden; }
.marquee{ overflow:hidden; will-change:transform; }
.mq-track{ display:flex; width:max-content; animation:mq 38s linear infinite; }
.marquee.rev .mq-track{ animation-direction:reverse; animation-duration:46s; }
.marquees:hover .mq-track{ animation-play-state:paused; }
.mq-set{ display:flex; }
.mq-item{ display:flex; align-items:center; font-size:clamp(3rem,8.5vw,8rem); font-weight:700; letter-spacing:-.045em; text-transform:uppercase; line-height:1.05; white-space:nowrap; }
.mq-item i{ font-style:normal; color:var(--accent); font-size:.45em; margin:0 .55em; }
.mq-outline{ color:transparent; -webkit-text-stroke:1.5px var(--ink); }
@keyframes mq{ to{ transform:translateX(-50%); } }

.reveal{ opacity:0; transform:translateY(40px); transition:opacity 1s var(--ease) var(--d), transform 1s var(--ease) var(--d); }
.reveal.in{ opacity:1; transform:none; }

/* ---------- work ---------- */
.work{ background:var(--ink); color:var(--paper); padding:7rem 2rem 8rem; position:relative; }
.sec-label{ display:flex; align-items:center; gap:.7rem; opacity:.6; margin-bottom:2.4rem; }
.sec-label::before{ content:""; width:8px; height:8px; border-radius:50%; background:var(--accent); }
.work-head{ display:flex; justify-content:space-between; align-items:flex-end; gap:2rem; flex-wrap:wrap; margin-bottom:4rem; }
.work-title{ font-size:clamp(3.6rem,13vw,13rem); line-height:.82; letter-spacing:-.055em; font-weight:700; text-transform:uppercase; }
.work-title .serif{ text-transform:none; color:var(--accent); letter-spacing:-.03em; font-size:1.1em; }
.work-ctrls{ display:flex; gap:.8rem; flex-wrap:wrap; }
.seg{ display:flex; border:1px solid rgba(236,232,223,.22); border-radius:999px; padding:4px; }
.seg button{ padding:10px 18px; border-radius:999px; color:rgba(236,232,223,.6); transition:background .4s var(--ease), color .4s; font-family:'DM Mono', monospace; font-size:12px; letter-spacing:.05em; text-transform:uppercase; }
.seg button:hover{ color:var(--paper); }
.seg button.on{ background:var(--paper); color:var(--ink); }
.seg sup{ font-size:.75em; margin-left:.35em; opacity:.6; }

.wl{ list-style:none; border-bottom:1px solid rgba(236,232,223,.16); }
.wrow{ display:grid; grid-template-columns:4rem 1fr 15rem 15rem 3rem; gap:1.5rem; align-items:center; padding:1.75rem 0; border-top:1px solid rgba(236,232,223,.16); outline:none;
  opacity:0; transform:translateY(34px);
  transition:opacity 1s var(--ease) var(--d), transform 1s var(--ease) var(--d), color .45s ease 0s, padding .6s var(--ease) 0s; }
.wrow.in{ opacity:1; transform:none; }
.wl:hover .wrow{ color:rgba(236,232,223,.28); }
.wl .wrow:hover, .wl .wrow:focus-visible{ color:var(--accent); padding-left:1.2rem; }
.wr-no{ opacity:.6; }
.wr-title{ font-size:clamp(1.7rem,3.8vw,3.6rem); font-weight:600; letter-spacing:-.04em; line-height:1; }
.wr-cat, .wr-med{ opacity:.7; line-height:1.4; }
.wr-arrow{ justify-self:end; opacity:0; transform:translate(-10px,10px); transition:opacity .4s, transform .6s var(--ease); }
.wrow:hover .wr-arrow{ opacity:1; transform:none; }
.wr-thumb{ display:none; }

.pv{ position:fixed; left:0; top:0; z-index:250; width:min(24vw,330px); aspect-ratio:4/5; pointer-events:none; }
.pv-in{ width:100%; height:100%; overflow:hidden; border-radius:6px; background:#1b1b1b; opacity:0; transform:scale(.55) rotate(-6deg); transition:opacity .4s ease, transform .7s var(--ease); box-shadow:0 30px 80px rgba(0,0,0,.5); }
.pv.on .pv-in{ opacity:1; transform:none; }

.wg{ display:grid; grid-template-columns:repeat(3,1fr); gap:3.5rem 1.8rem; align-items:start; }
.gcard{ outline:none; }
.wg > :nth-child(3n+2){ margin-top:4.5rem; }
.gc-img{ position:relative; aspect-ratio:4/5; overflow:hidden; border-radius:6px; background:#1b1b1b; }
.gc-img img, .gc-img svg{ transition:transform 1.2s var(--ease); }
.gcard:hover .gc-img img, .gcard:hover .gc-img svg{ transform:scale(1.07); }
.gc-tag{ position:absolute; top:12px; left:12px; background:var(--accent); color:var(--ink); padding:5px 10px; border-radius:999px; font-size:10.5px; }
.gc-meta{ display:flex; gap:1rem; padding-top:1rem; align-items:baseline; }
.gc-no{ color:var(--accent); }
.gc-title{ font-size:1.5rem; font-weight:600; letter-spacing:-.03em; }
.gc-sub{ opacity:.6; margin-top:.3rem; }


/* ---------- detail sheet ---------- */
.dt{ position:fixed; inset:0; z-index:500; }
.dt-panel{ text-align:left; position:absolute; inset:0; background:var(--paper); color:var(--ink); display:grid; grid-template-columns:1.25fr 1fr; overflow:hidden; animation:sheetIn .85s var(--ease2) both; }
.dt.out .dt-panel{ animation:sheetOut .5s var(--ease2) both; }
@keyframes sheetIn{ from{ clip-path:inset(100% 0 0 0); } to{ clip-path:inset(0); } }
@keyframes sheetOut{ from{ clip-path:inset(0); } to{ clip-path:inset(0 0 100% 0); } }
.dt-bar{ position:absolute; top:0; left:0; right:0; z-index:5; display:flex; justify-content:space-between; align-items:center; padding:1.4rem 2rem; mix-blend-mode:difference; color:#fff; pointer-events:none; }
.dt-close{ pointer-events:auto; display:inline-flex; align-items:center; gap:.5rem; padding:9px 16px; border:1px solid #fff; border-radius:999px; }
.dt-media{ background:#111; padding:5.5rem 2.5rem 2.5rem; animation:fadeUp .9s var(--ease) .25s both; min-height:0; }
.dt-media > *{ width:100%; height:100%; }
.dt-info{ text-align:left; align-items:flex-start; padding:6rem 3rem 2.5rem; display:flex; flex-direction:column; gap:.7rem; overflow:auto; animation:fadeUp .9s var(--ease) .35s both; }
@keyframes fadeUp{ from{ opacity:0; transform:translateY(30px); } to{ opacity:1; transform:none; } }
.dt-eyebrow{ color:var(--accent); }
.dt-title{ font-size:clamp(2.4rem,4.6vw,4.6rem); line-height:.92; letter-spacing:-.045em; font-weight:700; margin:.3rem 0; }
.dt-cat{ color:var(--mute); margin-bottom:1rem; }
.dt-desc{ line-height:1.7; font-size:16px; color:rgba(14,14,14,.78); margin-bottom:1.4rem; max-width:46ch; }
.dt-private{ display:inline-flex; align-items:center; gap:.5rem; color:var(--mute); }
.dt-nav{ margin-top:auto; padding-top:2.5rem; display:grid; grid-template-columns:1fr 1fr; gap:1rem; border-top:1px solid var(--line); }
.dt-navbtn{ display:flex; align-items:center; gap:.9rem; text-align:left; padding:1rem 0; font-weight:600; letter-spacing:-.02em; transition:color .3s, gap .5s var(--ease); }
.dt-navbtn em{ display:block; font-style:normal; color:var(--mute); font-weight:400; margin-bottom:.2rem; }
.dt-navbtn.right{ justify-content:flex-end; text-align:right; }
.dt-navbtn:hover{ color:var(--accent); gap:1.4rem; }

/* ---------- about ---------- */
.about{ padding:9rem 2rem 7rem; }
.about .sec-label{ color:var(--ink); }
.statement{ font-size:clamp(2.1rem,5.6vw,5.6rem); line-height:1.04; letter-spacing:-.045em; font-weight:600; max-width:19em; }
.w{ opacity:.14; transition:opacity .5s ease; }
.w.lit{ opacity:1; }
.w.em{ font-family:'Instrument Serif', serif; font-style:italic; font-weight:400; color:var(--accent); font-size:1.08em; letter-spacing:-.03em; }
.about-grid{ display:grid; grid-template-columns:1fr 1fr; gap:4rem; margin-top:6rem; padding-top:2.5rem; border-top:1px solid var(--line); }
.about-text{ font-size:1.15rem; line-height:1.7; max-width:34em; color:rgba(14,14,14,.8); }
.stats{ display:grid; grid-template-columns:repeat(3,1fr); gap:1.5rem; }
.stat b{ display:block; font-size:clamp(3rem,6vw,5.5rem); line-height:.9; letter-spacing:-.06em; font-weight:700; }
.stat b sup{ color:var(--accent); font-size:.5em; }
.stat span{ display:block; margin-top:.7rem; color:var(--mute); }
.skills3{ display:grid; grid-template-columns:repeat(3,1fr); gap:2rem; margin-top:6rem; }
.skcol{ border-top:1px solid var(--ink); padding-top:1.2rem; }
.skcol h4{ margin-bottom:1.4rem; color:var(--mute); font-weight:400; }
.skcol li{ list-style:none; font-size:clamp(1.5rem,2.4vw,2.2rem); font-weight:500; letter-spacing:-.035em; line-height:1.3; display:flex; align-items:center; gap:.7rem; transition:transform .5s var(--ease), color .3s; }
.skcol li::before{ content:""; width:0; height:8px; border-radius:50%; background:var(--accent); transition:width .5s var(--ease); }
.skcol li:hover{ color:var(--accent); transform:translateX(4px); }
.skcol li:hover::before{ width:8px; }

/* ---------- contact ---------- */
.contact{ background:var(--accent); padding:7rem 2rem 2rem; position:relative; }
.contact .sec-label::before{ background:var(--ink); }
.contact .sec-label{ opacity:.75; }
.contact-title{ font-size:clamp(3rem,11vw,12rem); line-height:1; letter-spacing:-.045em; word-spacing:.14em; font-weight:700; text-transform:uppercase; margin-bottom:7rem; }
.contact-title .serif{ display:inline-block; text-transform:none; letter-spacing:-.02em; font-size:1.1em; padding:0 .1em .14em 0; margin-right:.1em; }
.clinks{ list-style:none; border-bottom:1px solid var(--ink); }
.clink{ position:relative; overflow:hidden; display:flex; justify-content:space-between; align-items:center; padding:1.5rem 0; border-top:1px solid var(--ink); font-size:clamp(1.8rem,4.6vw,4.2rem); font-weight:600; letter-spacing:-.045em; transition:color .5s var(--ease), padding .6s var(--ease); isolation:isolate; }
.clink::before{ content:""; position:absolute; inset:0; background:var(--ink); transform:translateY(101%); transition:transform .6s var(--ease); z-index:-1; }
.clink:hover{ color:var(--accent); padding:1.5rem 1.2rem; }
.clink:hover::before{ transform:none; }
.cfoot{ display:flex; justify-content:space-between; align-items:center; gap:1rem; flex-wrap:wrap; margin-top:4rem; }
.totop{ display:inline-flex; align-items:center; gap:.6rem; }

/* ---------- responsive ---------- */
@media (max-width:1000px){
  .wg{ grid-template-columns:repeat(2,1fr); }
  .wg > :nth-child(3n+2){ margin-top:0; }
  .wg > :nth-child(even){ margin-top:3.5rem; }
  .wrow{ grid-template-columns:3rem 1fr 12rem 3rem; }
  .wr-med{ display:none; }
  .about-grid{ grid-template-columns:1fr; gap:3rem; }
  .skills3{ grid-template-columns:1fr; }
  .spin{ display:none; }

}
@media (max-width:700px){
  .nav{ padding:1.1rem 1.2rem; } .nav-links{ gap:1.2rem; }
  .hero, .work, .about, .contact{ padding-left:1.2rem; padding-right:1.2rem; }
  .hero-foot{ flex-direction:column; align-items:flex-start; gap:1.2rem; }
  .wg{ grid-template-columns:1fr; } .wg > :nth-child(n){ margin-top:0; }
  .wrow{ grid-template-columns:2.2rem 1fr 3rem; }
  .wr-cat{ display:none; }
  .dt-panel{ grid-template-columns:1fr; grid-template-rows:42% 1fr; }
  .dt-media{ padding:4.5rem 1rem 1rem; } .dt-info{ padding:1.6rem 1.2rem 2rem; }
  .dt-bar{ padding:1.1rem 1.2rem; }
  .stats{ grid-template-columns:1fr 1fr 1fr; }
}
@media (hover:none){
  .wrow{ grid-template-columns:2.2rem 1fr 64px; }
  .wr-arrow, .wr-cat, .wr-med{ display:none; }
  .wr-thumb{ display:block; width:64px; height:80px; border-radius:4px; overflow:hidden; }
  .pv{ display:none; }
}
@media (prefers-reduced-motion: reduce){
  .hl, .rise, .reveal, .wrow{ transition:none !important; transform:none !important; opacity:1 !important; }
  .mq-track, .spin{ animation:none; }
}
`;

export default function Portfolio() {
  const [ready, setReady] = useState(false);
  const [filter, setFilter] = useState("dev");
  const [view, setView] = useState("list");
  const [hover, setHover] = useState(null);
  const [openIndex, setOpenIndex] = useState(null);
  const [navLight, setNavLight] = useState(false);
  const lenisRef = useRef(null);
  const heroTitleRef = useRef(null);

  const items = useMemo(() => allProjects.filter((p) => p.group === filter), [filter]);
  const devCount = portfolioData.devProjects.length;
  const designCount = portfolioData.designProjects.length;
  const [first, last] = portfolioData.name.split(" ");

  /* smooth scroll */
  useEffect(() => {
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    window.scrollTo(0, 0);
    const lenis = new Lenis({
      duration: 1.25,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: !prefersReduced(),
    });
    lenis.stop(); // held until the loader lifts
    lenisRef.current = lenis;

    const marquees = Array.from(document.querySelectorAll(".marquee"));
    lenis.on("scroll", ({ velocity, scroll }) => {
      const skew = clamp(velocity * -0.3, -7, 7);
      marquees.forEach((m) => (m.style.transform = `skewX(${skew}deg)`));
      if (heroTitleRef.current) heroTitleRef.current.style.transform = `translate3d(0,${scroll * 0.12}px,0)`;
    });

    let raf;
    const loop = (t) => { lenis.raf(t); raf = requestAnimationFrame(loop); };
    raf = requestAnimationFrame(loop);

    const onClick = (e) => {
      const a = e.target.closest('a[href^="#"]');
      if (!a) return;
      const el = document.querySelector(a.getAttribute("href"));
      if (!el) return;
      e.preventDefault();
      lenis.scrollTo(el, { duration: 1.6, easing: (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2) });
    };
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("click", onClick);
      cancelAnimationFrame(raf);
      lenis.destroy();
    };
  }, []);

  /* nav text flips to light while it sits over the dark work section */
  useEffect(() => {
    const el = document.getElementById("work");
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setNavLight(e.isIntersecting), { rootMargin: "0px 0px -93% 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  /* hold scrolling during loader and while the detail sheet is open */
  useEffect(() => {
    const l = lenisRef.current;
    if (!l) return;
    ready && openIndex === null ? l.start() : l.stop();
  }, [ready, openIndex]);

  const handleNav = (dir) => setOpenIndex((i) => (i + dir + items.length) % items.length);
  const switchFilter = (k) => { setHover(null); setFilter(k); };

  return (
    <div className={`sj ${ready ? "ready" : ""}`}>
      <style>{CSS}</style>
      <Cursor />
      <div className="grain" />
      <Loader onReveal={() => setReady(true)} />

      <nav className={`nav ${navLight ? "light" : ""}`}>
        <a href="#home" className="nav-logo"><i /> SJ</a>
        <div className="nav-links mono">
          {["work", "about", "contact"].map((l) => (
            <Magnetic key={l} strength={0.25}><a href={`#${l}`}>{l}</a></Magnetic>
          ))}
        </div>
      </nav>

      {/* ---------------- hero ---------------- */}
      <section id="home" className="hero">
        <div className="hero-meta mono rise" style={{ "--d": ".2s" }}>
          <span>(Portfolio — 2026)</span>
          <span>{portfolioData.location} · <Clock /> IST</span>
        </div>

        <svg className="spin rise" style={{ "--d": "1.2s" }} viewBox="0 0 120 120" aria-hidden="true">
          <defs><path id="spinpath" d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0" /></defs>
          <text><textPath href="#spinpath" textLength="286" lengthAdjust="spacing">Design ✦ Develop ✦ Solve ✦ Design ✦ Develop ✦ Solve ✦</textPath></text>
          <circle cx="60" cy="60" r="5" fill="#000000" />
        </svg>

        <div>
             <h1 className="hero-title" ref={heroTitleRef} aria-label={portfolioData.name}>
            <Line text={first} />
            <Line text={last} base={first.length} className="jha" />
          </h1>

          <div className="hero-bottom rise" style={{ "--d": "1s" }}>
            <p className="hero-tag">
              Building digital products through <span className="serif">design</span>, <span className="serif">development</span> and strategy.
            </p>
            <div className="hero-ctas">
              <Magnetic><a href="#work" className="btn btn-solid"><span>See the work</span><span className="ic"><ArrowDown size={16} /></span></a></Magnetic>
              <Magnetic><a href={resumeFile} className="btn" target="_blank" rel="noreferrer"><span>Resume</span><span className="ic"><ArrowUpRight size={16} /></span></a></Magnetic>
            </div>
          </div>

          <div className="hero-foot mono rise" style={{ "--d": "1.15s" }}>
            <div className="chips">
              <span className="chip">Graphic Designer</span>
              <span className="chip">Full-Stack Developer</span>
            </div>
            <span className="scrolldown">Scroll <ArrowDown size={14} /></span>
          </div>
        </div>
      </section>

      <div className="marquees">
        <Marquee items={MARQUEE_A} />
        <Marquee items={MARQUEE_B} reverse />
      </div>

      {/* ---------------- work ---------------- */}
      <section id="work" className="work">
        <div className="sec-label mono">(01) Selected work</div>
        <div className="work-head">
          <Reveal as="h2" className="work-title">
            Work<span className="serif">&nbsp;&amp;</span><br />Play
          </Reveal>
          <Reveal delay={150} className="work-ctrls">
            <div className="seg">
              <button className={filter === "dev" ? "on" : ""} onClick={() => switchFilter("dev")}>Development<sup>{devCount}</sup></button>
              <button className={filter === "design" ? "on" : ""} onClick={() => switchFilter("design")}>Design<sup>{designCount}</sup></button>
            </div>
            <div className="seg">
              <button className={view === "list" ? "on" : ""} onClick={() => setView("list")}>List</button>
              <button className={view === "grid" ? "on" : ""} onClick={() => setView("grid")}>Grid</button>
            </div>
          </Reveal>
        </div>

        {view === "list" ? (
          <ul className="wl" key={`l-${filter}`} onMouseLeave={() => setHover(null)}>
            {items.map((p, i) => (
              <WorkRow key={p.id} p={p} i={i} onOpen={setOpenIndex} onHover={setHover} />
            ))}
          </ul>
        ) : (
          <div className="wg" key={`g-${filter}`}>
            {items.map((p, i) => (
              <WorkCard key={p.id} p={p} i={i} onOpen={setOpenIndex} />
            ))}
          </div>
        )}
        <Preview project={view === "list" ? hover : null} />
      </section>

      {/* ---------------- about ---------------- */}
      <section id="about" className="about">
        <div className="sec-label mono">(02) About</div>
        <Statement text="I'm a *designer* who *codes* — building brands, apps and dashboards that look good and work well." />

        <div className="about-grid">
          <Reveal>
            <p className="about-text">
              Based in {portfolioData.location}, I combine design, development, and digital marketing to build
              impactful products. My experience spans branding, marketing technology, web platforms, and mobile
              applications, with a strong focus on user experience and business outcomes.
            </p>
          </Reveal>
          <Reveal delay={120} className="stats">
            <div className="stat"><b>2<sup>+</sup></b><span className="mono">Years at GMS Group</span></div>
            <div className="stat"><b>{devCount}</b><span className="mono">Dev builds</span></div>
            <div className="stat"><b>{designCount}</b><span className="mono">Design pieces</span></div>
          </Reveal>
        </div>

        <div className="skills3">
          {Object.entries(SKILLS).map(([group, list], gi) => (
            <Reveal key={group} delay={gi * 110} className="skcol">
              <h4 className="mono">{group}</h4>
              <ul>{list.map((s) => <li key={s}>{s}</li>)}</ul>
            </Reveal>
          ))}
        </div>
      </section>

    
      <section id="contact" className="contact">
        <div className="sec-label mono">(03) Contact</div>
        <Reveal as="h2" className="contact-title">
          Let&rsquo;s build<br /><span className="serif">something</span> good.
        </Reveal>
        <ul className="clinks">
          {[
            ["LinkedIn", "https://linkedin.com/in/shubham-jha-417428251"],
            ["GitHub", "https://github.com/848838"],
            ["Behance", "https://www.behance.net/knowledgeworld11"],
            ["Resume", resumeFile],
          ].map(([name, href]) => (
            <li key={name}>
              <a className="clink" href={href} target="_blank" rel="noreferrer">
                <span>{name}</span><ArrowUpRight size={44} strokeWidth={1.4} />
              </a>
            </li>
          ))}
        </ul>
        <div className="cfoot mono">
          <span>© 2026 {portfolioData.name} — Designer · Developer · Solver</span>
          <span>{portfolioData.location} · <Clock /></span>
          <button className="totop mono" onClick={() => lenisRef.current?.scrollTo(0, { duration: 2 })}>Back to top <ArrowUp size={14} /></button>
        </div>
      </section>

      {openIndex !== null && (
        <Detail items={items} index={openIndex} onClose={() => setOpenIndex(null)} onNav={handleNav} />
      )}
    </div>
  );
}