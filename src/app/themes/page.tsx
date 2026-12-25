"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Check, ExternalLink } from "lucide-react";
import { useMemo, useState } from "react";
import { Reveal } from "@/components/Reveal";

// This page is interactive; metadata is exported through the route layout's global metadata.
type Category =
  | "All"
  | "Hospitality & Dining"
  | "Travel & Stays"
  | "Salons & Services"
  | "Wellness & Clinics"
  | "Retail & Local"
  | "Creative & Agency";

type Demo = {
  name: string;
  title?: string;
  descriptor: string;
  description?: string;
  category: Exclude<Category, "All">;
  url: string;
  liveLink?: string;
  tags: string[];
  features?: string[];
  key: string;
  theme: string;
  image?: string;
  src?: string;
};

const categories: Category[] = [
  "All",
  "Hospitality & Dining",
  "Travel & Stays",
  "Salons & Services",
  "Wellness & Clinics",
  "Retail & Local",
  "Creative & Agency",
];

const demos: Demo[] = [
  {
    name: "Shahrah N35",
    title: "Shahrah N35",
    descriptor: "Supercar maker in Lahore, concept",
    description: "Supercar maker in Lahore, concept",
    category: "Retail & Local",
    url: "https://shahrah-n35.vercel.app/",
    liveLink: "https://shahrah-n35.vercel.app/",
    tags: ["3D test drive", "Engine sound", "Build your own"],
    features: ["3D test drive", "Engine sound", "Build your own"],
    key: "shahrah",
    theme: "Car maker",
    image: "/shahrah-shot.jpg",
    src: "/shahrah-shot.jpg",
  },
  {
    name: "Hotel Grigal",
    title: "Hotel Grigal",
    descriptor: "Front desk dashboard for a hotel in Malta, concept",
    description: "Front desk dashboard for a hotel in Malta, concept",
    category: "Travel & Stays",
    url: "https://hotel-grigal-front-desk.vercel.app/",
    liveLink: "https://hotel-grigal-front-desk.vercel.app/",
    tags: ["Booking calendar", "Key board check-in", "Floor plan"],
    features: ["Booking calendar", "Key board check-in", "Floor plan"],
    key: "grigal",
    theme: "Dashboard",
    image: "/grigal-shot.jpg",
    src: "/grigal-shot.jpg",
  },
  {
    name: "Sular",
    title: "Sular",
    descriptor: "Townhouse hotel in Malta, concept",
    description: "Townhouse hotel in Malta, concept",
    category: "Travel & Stays",
    url: "https://sular-valletta.vercel.app/",
    liveLink: "https://sular-valletta.vercel.app/",
    tags: ["3D house tour", "Live room lights", "Room booking"],
    features: ["3D house tour", "Live room lights", "Room booking"],
    key: "sular",
    theme: "Hotel",
    image: "/sular-shot.jpg",
    src: "/sular-shot.jpg",
  },
  {
    name: "Għajn",
    title: "Għajn",
    descriptor: "Boat trips in Malta, concept",
    description: "Boat trips in Malta, concept",
    category: "Travel & Stays",
    url: "https://ghajn-boat-days.vercel.app/",
    liveLink: "https://ghajn-boat-days.vercel.app/",
    tags: ["3D boat tour", "Paint your boat", "Booking form"],
    features: ["3D boat tour", "Paint your boat", "Booking form"],
    key: "ghajn",
    theme: "Boat trips",
    image: "/ghajn-shot.jpg",
    src: "/ghajn-shot.jpg",
  },
  {
    name: "Iruvai",
    title: "Iruvai",
    descriptor: "Private island in the Maldives, concept",
    description: "Private island in the Maldives, concept",
    category: "Travel & Stays",
    url: "https://iruvai-island.vercel.app/",
    liveLink: "https://iruvai-island.vercel.app/",
    tags: ["3D island dive", "Villa plans", "Booking form"],
    features: ["3D island dive", "Villa plans", "Booking form"],
    key: "iruvai",
    theme: "Resort",
    image: "/iruvai-shot.jpg",
    src: "/iruvai-shot.jpg",
  },
  {
    name: "Qatra",
    title: "Qatra",
    descriptor: "Perfume house in Qatar, concept",
    description: "Perfume house in Qatar, concept",
    category: "Retail & Local",
    url: "https://qatra-perfume-vert.vercel.app/",
    liveLink: "https://qatra-perfume-vert.vercel.app/",
    tags: ["3D bottle builder", "Arabic names", "Shopping bag"],
    features: ["3D bottle builder", "Arabic names", "Shopping bag"],
    key: "qatra",
    theme: "Perfume shop",
    image: "/qatra-shot.jpg",
    src: "/qatra-shot.jpg",
  },
  {
    name: "Petroua",
    title: "Petroua",
    descriptor: "Mosaic studio in Cyprus, concept",
    description: "Mosaic studio in Cyprus, concept",
    category: "Creative & Agency",
    url: "https://petroua-mosaics.vercel.app/",
    liveLink: "https://petroua-mosaics.vercel.app/",
    tags: ["3D mosaics", "Floor designer", "Class booking"],
    features: ["3D mosaics", "Floor designer", "Class booking"],
    key: "petroua",
    theme: "Studio",
    image: "/petroua-shot.jpg",
    src: "/petroua-shot.jpg",
  },
  {
    name: "Singhaar",
    title: "Singhaar",
    descriptor: "Beauty salon, Model Town Lahore",
    description: "Beauty salon, Model Town Lahore",
    category: "Salons & Services",
    url: "https://singhaar-salon.vercel.app/",
    liveLink: "https://singhaar-salon.vercel.app/",
    tags: ["Bridal packages", "Price menu", "WhatsApp bookings"],
    features: ["Bridal packages", "Price menu", "WhatsApp bookings"],
    key: "singhaar",
    theme: "Salon",
    image: "/singhaar-shot.jpg",
    src: "/singhaar-shot.jpg",
  },
  {
    name: "Hajjam",
    title: "Hajjam",
    descriptor: "Barbershop, DHA Lahore",
    description: "Barbershop, DHA Lahore",
    category: "Salons & Services",
    url: "https://hajjam-barbers.vercel.app/",
    liveLink: "https://hajjam-barbers.vercel.app/",
    tags: ["Price board", "Slot booking", "Dulha package"],
    features: ["Price board", "Slot booking", "Dulha package"],
    key: "hajjam",
    theme: "Barbershop",
    image: "/hajjam-shot.jpg",
    src: "/hajjam-shot.jpg",
  },
  {
    name: "Harkat",
    title: "Harkat",
    descriptor: "Physiotherapy clinic, Lahore",
    description: "Physiotherapy clinic, Lahore",
    category: "Wellness & Clinics",
    url: "https://harkat-physio.vercel.app/",
    liveLink: "https://harkat-physio.vercel.app/",
    tags: ["Conditions explained", "Home visits", "WhatsApp bookings"],
    features: ["Conditions explained", "Home visits", "WhatsApp bookings"],
    key: "harkat",
    theme: "Clinic",
    image: "/harkat-shot.jpg",
    src: "/harkat-shot.jpg",
  },
  {
    name: "Phulkari",
    title: "Phulkari",
    descriptor: "Punjabi restaurant, Lahore",
    description: "Punjabi restaurant, Lahore",
    category: "Hospitality & Dining",
    url: "https://phulkari-restaurant.vercel.app/",
    liveLink: "https://phulkari-restaurant.vercel.app/",
    tags: ["Half / full kg prices", "Family platters", "WhatsApp bookings"],
    features: ["Half / full kg prices", "Family platters", "WhatsApp bookings"],
    key: "phulkari",
    theme: "Restaurant",
    image: "/phulkari-shot.jpg",
    src: "/phulkari-shot.jpg",
  },
  {
    name: "Jharoka",
    title: "Jharoka",
    descriptor: "Specialty café, Lahore",
    description: "Specialty café, Lahore",
    category: "Hospitality & Dining",
    url: "https://jharoka-cafe.vercel.app/",
    liveLink: "https://jharoka-cafe.vercel.app/",
    tags: ["Menu in rupees", "WhatsApp bookings", "Urdu touches"],
    features: ["Menu in rupees", "WhatsApp bookings", "Urdu touches"],
    key: "jharoka",
    theme: "Café",
    image: "/jharoka-shot.jpg",
    src: "/jharoka-shot.jpg",
  },
  {
    name: "Angeethi",
    title: "Angeethi",
    descriptor: "Karahi restaurant, Lahore",
    description: "Karahi restaurant, Lahore",
    category: "Hospitality & Dining",
    url: "https://angeethi-restaurant-ochre.vercel.app/",
    liveLink: "https://angeethi-restaurant-ochre.vercel.app/",
    tags: ["3D cooking scroll", "WhatsApp order basket", "Table booking"],
    features: ["3D cooking scroll", "WhatsApp order basket", "Table booking"],
    key: "angeethi",
    theme: "Restaurant",
    image: "/angeethi-shot.jpg",
    src: "/angeethi-shot.jpg",
  },
  {
    name: "Le Rocher",
    title: "Le Rocher",
    descriptor: "Cocktail bar & fine dining",
    description: "Cocktail bar & fine dining",
    category: "Hospitality & Dining",
    url: "https://le-rocher.vercel.app",
    liveLink: "https://le-rocher.vercel.app",
    tags: ["Menu design", "Reservations", "Location-ready"],
    features: ["Menu design", "Reservations", "Location-ready"],
    key: "rocher",
    theme: "Bar & dining",
    image: "/le-rocher.png.jpg",
    src: "/le-rocher.png.jpg",
  },
  {
    name: "Bloom & Bark",
    title: "Bloom & Bark",
    descriptor: "Neighbourhood flower studio & bouquet reservations",
    description: "Neighbourhood flower studio & bouquet reservations",
    category: "Retail & Local",
    url: "https://bloom-bark.vercel.app",
    liveLink: "https://bloom-bark.vercel.app",
    tags: ["Weekly collection", "Online reservations", "Local delivery"],
    features: ["Weekly collection", "Online reservations", "Local delivery"],
    key: "bloom",
    theme: "Florist",
    image: "/bloom-bark.png.jpg",
    src: "/bloom-bark.png.jpg",
  },
  {
    name: "Aawaiz Studio",
    title: "Aawaiz Studio",
    descriptor: "Creative portfolio & digital design partner",
    description: "Creative portfolio & digital design partner",
    category: "Creative & Agency",
    url: "https://portfolio1-hazel-seven.vercel.app/",
    liveLink: "https://portfolio1-hazel-seven.vercel.app/",
    tags: ["Interactive layouts", "Premium animations", "Work showcase"],
    features: ["Interactive layouts", "Premium animations", "Work showcase"],
    key: "portfolio",
    theme: "Creative portfolio",
    image: "/portfolio-shot.jpg",
    src: "/portfolio-shot.jpg",
  },
  {
    name: "Chicago's Pizza Factory",
    title: "Chicago's Pizza Factory",
    descriptor: "Classic pizza parlor & quick online ordering",
    description: "Classic pizza parlor & quick online ordering",
    category: "Hospitality & Dining",
    url: "https://chicago-s.vercel.app/",
    liveLink: "https://chicago-s.vercel.app/",
    tags: ["Visual menu", "Instant booking", "Location & hours"],
    features: ["Visual menu", "Instant booking", "Location & hours"],
    key: "chicago",
    theme: "Pizza & dining",
    image: "/chicago-shot.jpg",
    src: "/chicago-shot.jpg",
  },
  {
    name: "Palau Premium",
    title: "Palau Premium",
    descriptor: "Luxury gin brand & exquisite lounge experience",
    description: "Luxury gin brand & exquisite lounge experience",
    category: "Hospitality & Dining",
    url: "https://luxury-gin-palau-landing-page.vercel.app/",
    liveLink: "https://luxury-gin-palau-landing-page.vercel.app/",
    tags: ["Premium Aesthetics", "Product Showcase", "Reservations"],
    features: ["Premium Aesthetics", "Product Showcase", "Reservations"],
    key: "gin-palau",
    theme: "Luxury dining & spirits",
    image: "/gin-palau.png.jpg",
    src: "/gin-palau.png.jpg",
  },
  {
    name: "Sira Bar",
    title: "Sira Bar",
    descriptor: "Sultry nightlife venue & cocktail lounge",
    description: "Sultry nightlife venue & cocktail lounge",
    category: "Hospitality & Dining",
    url: "https://premium-sira-bar-landing-page.vercel.app/",
    liveLink: "https://premium-sira-bar-landing-page.vercel.app/",
    tags: ["Event schedules", "Bar experience", "Private hire"],
    features: ["Event schedules", "Bar experience", "Private hire"],
    key: "sira-bar",
    theme: "Bar & lounge",
    image: "/sira-bar.png.jpg",
    src: "/sira-bar.png.jpg",
  },
  {
    name: "Corehaus",
    title: "Corehaus",
    descriptor: "Advanced fitness training & group gym workouts",
    description: "Advanced fitness training & group gym workouts",
    category: "Wellness & Clinics",
    url: "https://premium-corehaus-landing-page.vercel.app/",
    liveLink: "https://premium-corehaus-landing-page.vercel.app/",
    tags: ["Class Booking", "Membership options", "High Performance"],
    features: ["Class Booking", "Membership options", "High Performance"],
    key: "corehaus",
    theme: "Athletic performance",
    image: "/corehaus.png.jpg",
    src: "/corehaus.png.jpg",
  },
  {
    name: "Luxe Haven",
    title: "Luxe Haven",
    descriptor: "Beverly Hills hair salon & spa",
    description: "Beverly Hills hair salon & spa",
    category: "Salons & Services",
    url: "https://salon-code-xg6g.vercel.app/",
    liveLink: "https://salon-code-xg6g.vercel.app/",
    tags: ["Appointment booking", "Stylist showcase", "Full service menu"],
    features: ["Appointment booking", "Stylist showcase", "Full service menu"],
    key: "salon-code",
    theme: "Salon & styling",
    image: "/luxe-haven-shot.jpg",
    src: "/luxe-haven-shot.jpg",
  },
];

function ThemePreview({ demo }: { demo: Demo }) {
  const imageSrc = demo.image || demo.src;
  if (imageSrc) {
    return (
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-900/10 dark:bg-black/40">
        <Image
          src={imageSrc}
          alt={demo.name || demo.title || "Theme preview"}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover w-full h-full transition-transform duration-700 ease-[cubic-bezier(0.25,0.1,0.25,1)] group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>
    );
  }

  if (demo.key === "rocher") {
    return <div className="relative h-full min-h-[245px] overflow-hidden bg-[#241c19] p-5 text-white sm:p-6">
      <div className="absolute -right-8 -top-12 h-48 w-48 rounded-full bg-amber-700/30 blur-3xl" />
      <div className="absolute bottom-0 right-0 h-[70%] w-[53%] rounded-tl-[90px] bg-gradient-to-br from-[#a36843] via-[#51372e] to-[#171312] opacity-80" />
      <div className="absolute bottom-6 right-6 h-28 w-20 rotate-[-9deg] rounded-[14px] border border-white/20 bg-gradient-to-b from-amber-200/50 to-rose-950/80 shadow-2xl" />
      <div className="relative flex items-center justify-between"><span className="text-xs font-bold text-amber-100">LE ROCHER</span><span className="text-[11px] text-white/60">MENU &nbsp; VISIT</span></div>
      <div className="relative mt-11 max-w-[195px]"><p className="text-[11px] text-amber-200/80">A table worth lingering at</p><h3 className="mt-2 font-serif text-[27px] leading-[1.02] tracking-[-.05em]">Dinner, with a little more <i>indulgence.</i></h3><p className="mt-2 text-[11px] text-white/60">Seasonal plates. Considered cocktails. Your evening starts here.</p><span className="mt-4 inline-flex items-center gap-2 border border-amber-100/40 px-3 py-2 text-[11px] font-semibold">Reserve a table <ArrowUpRight size={9} /></span></div>
      <div className="absolute bottom-3 left-5 text-[10px] text-white/40">48 RUE DE LA PAIX · PARIS</div>
    </div>;
  }
  if (demo.key === "bloom") {
    return <div className="relative h-full min-h-[245px] overflow-hidden bg-[#f8e9e3] p-5 text-[#273b32] sm:p-6">
      <div className="absolute -right-8 top-9 h-40 w-40 rounded-full bg-[#e6aa91]/65 blur-[1px]" />
      <div className="absolute bottom-0 right-0 h-[78%] w-[58%] rounded-tl-[120px] bg-gradient-to-br from-[#d1b7a2] via-[#efc7ad] to-[#fbddd0]" />
      <div className="absolute bottom-4 right-7 h-32 w-24 rounded-[48%_48%_42%_42%] bg-[#8e715a]/70 shadow-xl"><span className="absolute left-2 top-[-10px] h-12 w-7 -rotate-12 rounded-[60%_50%_55%_50%] bg-[#8e715a]" /><span className="absolute right-2 top-[-10px] h-12 w-7 rotate-12 rounded-[50%_60%_50%_55%] bg-[#8e715a]" /><span className="absolute left-1/2 top-14 h-2 w-2 -translate-x-1/2 rounded-full bg-[#42382f]" /></div>
      <div className="relative flex items-center justify-between"><span className="text-xs font-black tracking-[-.04em]">bloom <i className="font-serif font-normal">& bark</i></span><span className="text-[11px] font-semibold">SERVICES &nbsp; BOOK</span></div>
      <div className="relative mt-11 max-w-[195px]"><p className="text-[11px] font-bold text-[#728273]">Good hair days, for every kind</p><h3 className="mt-2 font-serif text-[30px] leading-[.98] tracking-[-.06em]">A little <i>freshen up</i> goes a long way.</h3><p className="mt-2 text-[11px] text-[#67736b]">Kind hands. Clean coats. Very happy tails.</p><span className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#314f40] px-3.5 py-2 text-[11px] font-semibold text-white">Book your pup <ArrowUpRight size={9} /></span></div>
      <div className="absolute bottom-3 left-5 text-[10px] font-bold text-[#78877e]">LOVE, CARE & A LITTLE BOW</div>
    </div>;
  }
  if (demo.key === "serene") {
    return <div className="relative h-full min-h-[245px] overflow-hidden bg-[#e9eee6] p-5 text-[#293b35] sm:p-6">
      <div className="absolute -right-4 -top-12 h-48 w-48 rounded-full border border-[#7e9681]/20" /><div className="absolute right-9 top-5 h-44 w-44 rounded-full border border-[#7e9681]/20" />
      <div className="absolute bottom-[-35px] right-8 h-44 w-32 rounded-t-[70px] bg-gradient-to-b from-[#c3cdbd] to-[#7f9587] opacity-80" />
      <div className="absolute right-[88px] top-[89px] h-24 w-24 rounded-full bg-[#d8bb8e]/70 blur-[1px]" />
      <div className="relative flex items-center justify-between"><span className="text-xs font-semibold">SERENE</span><span className="text-[11px] text-[#73837a]">STUDIO &nbsp; CLASSES</span></div>
      <div className="relative mt-11 max-w-[200px]"><p className="text-[11px] text-[#778a7c]">Space to come back to yourself</p><h3 className="mt-2 font-serif text-[30px] leading-[.98] tracking-[-.06em]">Make room for <i>stillness.</i></h3><p className="mt-2 text-[11px] text-[#697a71]">Mindful movement. A softer pace. Your first class is on us.</p><span className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#365449] px-3.5 py-2 text-[11px] font-semibold text-white">Explore the studio <ArrowUpRight size={9} /></span></div>
      <div className="absolute bottom-3 left-5 text-[10px] text-[#7d8f84]">BREATHE IN · LET GO</div>
    </div>;
  }
  return <div className="relative h-full min-h-[245px] overflow-hidden bg-[#eef1f6] p-5 text-[#15223c] sm:p-6 dark:bg-[#e9edf4]">
    <div className="relative flex items-center justify-between"><span className="text-xs font-bold tracking-[-.02em]">ledgerly<span className="text-violet-600">.</span></span><span className="text-[11px] text-[#60708a]">SOLUTIONS &nbsp; INSIGHTS</span></div>
    <div className="relative mt-8 max-w-[210px]"><p className="text-[11px] font-semibold text-violet-700">A clearer view of your next move</p><h3 className="mt-2 text-[27px] font-semibold leading-[1.02] tracking-[-.065em]">Make your money work <span className="text-violet-600">smarter.</span></h3><p className="mt-2 text-[11px] text-[#64728a]">Modern guidance for the goals you’re actually building toward.</p></div>
    <div className="absolute bottom-4 right-5 w-[38%] rounded-xl border border-white bg-[var(--surface)] p-3 shadow-lg"><div className="flex items-center justify-between text-[10px] text-[#69768b]"><span>Portfolio health</span><span className="text-violet-600 font-semibold">+8.4%</span></div><div className="mt-2 flex h-10 items-end gap-1">{[35, 46, 39, 61, 55, 74, 83, 71, 95].map((height, index) => <span key={index} style={{ height: `${height}%` }} className="flex-1 rounded-t-sm bg-violet-500/70" />)}</div></div>
    <div className="relative mt-4 inline-flex items-center gap-1.5 rounded-md bg-[#172847] px-3 py-2 text-[11px] font-semibold text-white">Start a conversation <ArrowUpRight size={9} /></div>
    <div className="absolute bottom-3 left-5 text-[10px] font-bold text-[#6f7c92]">CLARITY IN EVERY DECISION</div>
  </div>;
}

export default function ThemesPage() {
  const [activeCategory, setActiveCategory] = useState<Category>("All");
  const filtered = useMemo(() => activeCategory === "All" ? demos : demos.filter((demo) => demo.category === activeCategory), [activeCategory]);

  return (
    <div className="relative isolate min-h-[70vh] overflow-hidden">
      <section className="mx-auto max-w-7xl px-5 pb-12 pt-20 sm:px-8 sm:pt-24">
        <Reveal>
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-2xl"><h1 className="mt-7 text-[clamp(2.7rem,6vw,5rem)] font-semibold leading-[1.02] tracking-[-.07em] text-ink">Distinctive by design.<br /><span>Fast by default.</span></h1><p className="mt-5 max-w-xl text-base leading-7 text-ink-soft">A few live directions for the businesses people love to find. Each one is responsive, booking-ready and built to make the next step obvious.</p></div>
          </div>
        </Reveal>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-24 sm:px-8 lg:pb-32">
        <Reveal delay={0.08}>
          <div className="flex flex-wrap items-center gap-2 border-b border-line pb-5" role="tablist" aria-label="Filter website themes">
            {categories.map((category) => <button key={category} type="button" role="tab" aria-selected={activeCategory === category} onClick={() => setActiveCategory(category)} className={`relative rounded-full px-4 py-2.5 text-[13px] font-semibold transition-colors ${activeCategory === category ? "text-brand-ink" : "text-ink-soft hover:bg-paper-deep"}`}>
              {activeCategory === category && <motion.span layoutId="theme-filter" className="absolute inset-0 -z-0 rounded-full bg-brand" transition={{ type: "spring", stiffness: 400, damping: 32 }} />}
              <span className="relative z-10">{category}</span>
            </button>)}
          </div>
        </Reveal>

        <motion.div layout className="mt-7 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((demo, index) => <motion.article key={demo.key} layout initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 14 }} transition={{ duration: 0.32, delay: index * 0.035 }} className="group min-w-0 max-w-full overflow-hidden rounded-[27px] bg-[var(--surface)] border border-line transition-all duration-300 hover:-translate-y-1 hover:border-violet-500/40 hover:shadow-xl">
              <div className="relative overflow-hidden">
                <ThemePreview demo={demo} />
              </div>
              <div className="p-5 sm:p-6 min-w-0 overflow-hidden">
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start min-w-0">
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-bold text-violet-600 dark:text-brass truncate">{demo.category}</p>
                    <h2 className="mt-1.5 text-xl font-semibold tracking-[-.045em] text-ink truncate">{demo.name || demo.title}</h2>
                    <p className="mt-1 text-xs text-muted line-clamp-1">{demo.descriptor || demo.description}</p>
                  </div>
                  <span className="w-fit shrink-0 rounded-full border border-line px-2.5 py-1.5 text-xs font-semibold text-muted">{demo.theme}</span>
                </div>
                <div className="mt-4 flex flex-wrap gap-1.5">{(demo.tags || demo.features || []).map((tag) => <span key={tag} className="inline-flex items-center gap-1 rounded-full bg-paper-deep px-2.5 py-1.5 text-xs font-medium text-ink-soft"><Check size={10} className="text-violet-600 dark:text-brass" />{tag}</span>)}</div>
                <a
                  href={demo.url || demo.liveLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 flex items-center justify-between gap-3 min-w-0 max-w-full overflow-hidden rounded-xl border border-line px-4 py-3 text-[13px] font-semibold text-ink-soft transition-all hover:border-violet-500/30 hover:bg-paper-deep hover:text-violet-700 dark:hover:bg-violet-400/[0.05] dark:hover:text-ink"
                >
                  <span className="inline-flex shrink-0 items-center gap-2">
                    Launch live demo <ExternalLink size={13} className="shrink-0" />
                  </span>
                  <span className="min-w-0 max-w-[55%] truncate overflow-hidden text-ellipsis font-mono text-xs font-medium text-muted text-right">
                    {new URL(demo.url || demo.liveLink || "").hostname}
                  </span>
                </a>
              </div>
            </motion.article>)}
          </AnimatePresence>
        </motion.div>
        <div className="mt-10 flex flex-col items-center justify-between gap-4 rounded-2xl bg-[var(--surface)] border border-line px-5 py-4 text-center sm:flex-row sm:text-left"><p className="text-xs text-ink-soft">Your business isn’t a template. These are just the starting points.</p><Link href="/contact" className="inline-flex items-center gap-2 text-xs font-semibold text-violet-700 dark:text-brass">Get a custom 48-hour preview <ArrowUpRight size={14} /></Link></div>
      </section>
    </div>
  );
}
