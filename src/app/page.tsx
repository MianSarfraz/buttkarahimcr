"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BookingForm from "@/components/BookingForm";
import { ReelRow } from "@/components/ReelCard";
import { useCart } from "@/context/CartContext";
import { Plus, ShoppingBag, ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const FeaturedItemContent = ({ name, desc, image, variants }: { name: string, desc: string, image: string, variants: { size: string, price: string }[] }) => {
    const [selectedVariant, setSelectedVariant] = useState(variants[0]);

    return (
        <>
            <div className="flex justify-between items-start mb-2">
                <h3 className="font-display text-2xl text-white italic transition-colors duration-300 group-hover:text-primary">
                    {name}
                </h3>
                <span className="text-primary font-bold">{selectedVariant.price}</span>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed mb-6 line-clamp-2">
                {desc}
            </p>

            <div className="flex flex-col gap-4">
                {/* Size Selector */}
                {variants.length > 1 && (
                    <div className="flex items-center gap-2 bg-white/5 rounded-lg p-1 border border-white/10 self-start">
                        {variants.map((v) => (
                            <button
                                key={v.size}
                                onClick={() => setSelectedVariant(v)}
                                className={`px-3 py-1.5 rounded-md text-[9px] font-bold uppercase tracking-widest transition-all duration-300 ${selectedVariant.size === v.size
                                    ? "bg-primary text-white shadow-lg"
                                    : "text-gray-500 hover:text-white"
                                    }`}
                            >
                                {v.size}
                            </button>
                        ))}
                    </div>
                )}

                <div className="w-full flex items-center justify-center gap-2 py-4 bg-gray-800/50 border border-gray-700 rounded-full text-gray-400 text-[10px] font-bold uppercase tracking-widest shadow-lg">
                    Online Orders Coming Soon
                </div>
            </div>
        </>
    );
};

const signatures = [
    {
        name: "Desi Chicken Karahi",
        desc: "Butt Special Organic Chicken cooked in traditional spices.",
        image: "/Desi Chicken Karahi-100.jpg.jpeg",
        variants: [{ size: "½ Kg", price: "£19.99" }, { size: "1 Kg", price: "£39.99" }]
    },
    {
        name: "Lamb Karahi",
        desc: "Slow-cooked tender lamb in rich aromatic spices.",
        image: "/Lamb Karahi Butt Special -100.jpg.jpeg",
        variants: [{ size: "½ Kg", price: "£21.99" }, { size: "1 Kg", price: "£41.99" }]
    },
    {
        name: "Mix Grill",
        desc: "Assorted grilled meats served with salad & Afghan naan.",
        image: "/Mix Grill Platter-100.jpg.jpeg",
        variants: [{ size: "Large", price: "£29.99" }]
    },
    {
        name: "Peshawari Chapli Kabab",
        desc: "Famous flat minced kabab with pomegranate seeds and special spices.",
        image: "/Chapli kabab-100.jpg.jpeg",
        variants: [{ size: "Large", price: "£6.99" }]
    },
    {
        name: "BBQ Platter",
        desc: "Combination of Charsi Tikka, Chops, Chicken Leg & more.",
        image: "/bbq platter -100.jpg.jpeg",
        variants: [{ size: "Serves 2-4", price: "£41.99" }]
    },
    {
        name: "Kabuli Pulao",
        desc: "Traditional Afghan rice with carrots and raisins.",
        image: "/kabuli pulao-100.jpg.jpeg",
        variants: [{ size: "Large", price: "£10.99" }]
    },
    {
        name: "Charsi Tikka",
        desc: "Succulent charsi-style tikka skewers.",
        image: "/Charsi TikkaCharsi Tikka-100.jpg.jpeg",
        variants: [{ size: "1 Kg", price: "£33.99" }]
    },
    {
        name: "Finger Fish",
        desc: "Crispy fried fresh fish fingers.",
        image: "/finger fish-100.jpg.jpeg",
        variants: [{ size: "1 Kg", price: "£22.99" }]
    }
];

// Dishes that orbit "The Art of Karahi": real kitchen photos alternated with menu shots.
const orbitDishes = [
    { img: "/photos/lamb-karahi-closeup.jpg", name: "Lamb Karahi" },
    { img: "/Charsi TikkaCharsi Tikka-100.jpg.jpeg", name: "Charsi Tikka" },
    { img: "/photos/smoking-bbq-platter.jpg", name: "BBQ Platter" },
    { img: "/Desi Chicken Karahi-100.jpg.jpeg", name: "Desi Karahi" },
    { img: "/photos/chicken-seekh-kababs.jpg", name: "Seekh Kabab" },
    { img: "/kabuli pulao-100.jpg.jpeg", name: "Kabuli Pulao" },
    { img: "/photos/chapli-kabab-plate.jpg", name: "Chapli Kabab" },
    { img: "/Charsi Chops LambCharsi Chops Lamb-100.jpg.jpeg", name: "Lamb Chops" },
];

export default function Home() {
    const { addToCart } = useCart();

    useEffect(() => {
        gsap.registerPlugin(ScrollTrigger);

        // Rotating Plates Animation
        gsap.to("#orbit-ring", { rotation: 360, duration: 80, repeat: -1, ease: "none" });
        gsap.to("#orbit-ring-inner", { rotation: -360, duration: 120, repeat: -1, ease: "none" });
        // Counter-rotate each plate so photos and labels stay upright.
        gsap.to(".orbit-plate", { rotation: -360, duration: 80, repeat: -1, ease: "none" });

        // Parallax and Reveal Animations
        const revealSections = document.querySelectorAll(".reveal-trigger");
        revealSections.forEach((section) => {
            gsap.fromTo(section.children, { y: 50, opacity: 0 }, {
                y: 0,
                opacity: 1,
                duration: 1,
                stagger: 0.2,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: section,
                    start: "top 80%",
                },
            });
        });
    }, []);

    return (
        <main className="min-h-screen bg-dark overflow-x-hidden">
            <Navbar />

            {/* Hero Section */}
            <header className="relative h-screen w-full overflow-hidden flex items-center justify-center bg-black">
                {/* Video Container */}
                <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
                    <iframe
                        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full min-w-[177.77vh] min-h-[56.25vw] object-cover opacity-60"
                        src="https://www.youtube.com/embed/6vQJyOY6tX8?autoplay=1&mute=1&controls=0&loop=1&playlist=6vQJyOY6tX8&playsinline=1&showinfo=0&rel=0&iv_load_policy=3&disablekb=1&modestbranding=1"
                        title="Hero Video"
                        frameBorder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    ></iframe>

                    {/* Dark Gradient Overlay */}
                    <div className="absolute inset-0 bg-black/40 z-10"></div>
                </div>

                <div className="relative z-20 text-center px-4 w-full h-full flex flex-col items-center justify-center">
                    <div className="flex flex-col items-center justify-center gap-6 md:gap-10 mt-10">
                        <h1 className="font-display text-white leading-[0.9] drop-shadow-[0_4px_4px_rgba(0,0,0,0.9)] scale-up-anim">
                            <span className="sr-only">Butt Karahi - Authentic Pakistani Restaurant in Manchester</span>
                            <span className="block text-4xl sm:text-6xl md:text-8xl lg:text-9xl mb-2">
                                THE MASTER
                            </span>
                            <div className="flex items-center justify-center gap-3 md:gap-6 text-primary drop-shadow-[0_4px_4px_rgba(0,0,0,0.9)]">
                                <span className="font-light italic text-xl sm:text-3xl md:text-5xl self-center pt-2">
                                    OF
                                </span>
                                <span className="font-urdu text-3xl sm:text-5xl md:text-7xl leading-none">
                                    کڑاہی
                                </span>
                            </div>
                        </h1>

                        <div className="pt-4">
                            <Link
                                href="/menu"
                                className="group relative inline-flex items-center justify-center px-8 py-3 md:px-12 md:py-4 overflow-hidden rounded-full bg-primary text-white transition-all duration-300 hover:scale-105 hover:shadow-glow shadow-xl shadow-black/50 border border-white/20"
                            >
                                <span className="relative text-xs md:text-sm font-bold tracking-[0.2em] uppercase z-10">
                                    Order Now
                                </span>
                            </Link>
                        </div>
                    </div>
                </div>
            </header>

            {/* Our Story Section */}
            <section id="story" className="relative pt-32 pb-0 bg-dark overflow-hidden">
                <div className="max-w-[1400px] mx-auto px-6 md:px-12 grid md:grid-cols-2 gap-20 items-center mb-10 relative z-10">
                    <div className="order-2 md:order-1 space-y-8">
                        <div>
                            <span className="block text-primary font-bold tracking-[0.3em] text-xs uppercase mb-4">
                                Our Heritage
                            </span>
                            <h2 className="font-display text-4xl md:text-6xl text-white leading-tight mb-6">
                                97 Wilmslow Road. <br />{" "}
                                <span className="text-white/40 italic">A Legend is Born.</span>
                            </h2>
                            <p className="text-gray-400 text-lg leading-relaxed font-light border-l-2 border-primary/50 pl-6">
                                In the heart of Manchester&apos;s Curry Mile, Butt Karahi stands
                                as a testament to authentic Pakistani culinary tradition. We
                                don&apos;t just cook food; we craft an experience using the same
                                iron woks and high flames that have defined our legacy.
                            </p>
                        </div>
                    </div>
                    <div className="order-1 md:order-2 relative">
                        <div className="relative z-10 img-zoom-container rounded-sm overflow-hidden border-b-4 border-primary shadow-2xl">
                            <img
                                src="/photos/chef-wilmslow-road.jpg"
                                alt="Butt Karahi chef at work in the kitchen at 97 Wilmslow Road, Manchester"
                                className="w-full h-[300px] md:h-[500px] object-cover object-[center_62%] filter grayscale contrast-125 hover:grayscale-0 transition-all duration-700 mx-auto"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* Experience Section (Rotating Plates) */}
            <section className="relative py-24 md:py-36 bg-dark overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-b from-[#050505] via-[#0a0606] to-[#050505]"></div>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[320px] h-[320px] md:w-[620px] md:h-[620px] bg-primary/10 blur-[140px] rounded-full"></div>

                <div className="relative mx-auto w-[290px] h-[290px] sm:w-[440px] sm:h-[440px] md:w-[680px] md:h-[680px] lg:w-[740px] lg:h-[740px]">
                    {/* Inner dashed ring */}
                    <div id="orbit-ring-inner" className="absolute inset-[16%] rounded-full border border-dashed border-primary/20 pointer-events-none">
                        <span className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-primary"></span>
                        <span className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-1.5 h-1.5 rounded-full bg-primary/60"></span>
                    </div>

                    {/* Outer ring with dishes */}
                    <div id="orbit-ring" className="absolute inset-0 rounded-full border border-white/10 pointer-events-none">
                        {orbitDishes.map((dish, i) => {
                            const angle = (i / orbitDishes.length) * Math.PI * 2;
                            const left = 50 + 50 * Math.sin(angle);
                            const top = 50 - 50 * Math.cos(angle);
                            return (
                                <div
                                    key={dish.name}
                                    className="absolute -translate-x-1/2 -translate-y-1/2"
                                    style={{ left: `${left}%`, top: `${top}%` }}
                                >
                                    <div className="orbit-plate relative w-14 h-14 sm:w-20 sm:h-20 md:w-32 md:h-32 lg:w-36 lg:h-36">
                                        <div className="w-full h-full rounded-full overflow-hidden border-2 md:border-4 border-[#151515] ring-1 ring-primary/30 shadow-glow bg-black">
                                            <img src={dish.img} alt={`${dish.name} at Butt Karahi Manchester`} loading="lazy" className="w-full h-full object-cover scale-110" />
                                        </div>
                                        <span className="hidden md:block absolute left-1/2 -translate-x-1/2 top-full mt-3 whitespace-nowrap text-[10px] font-bold uppercase tracking-[0.3em] text-white/60">
                                            {dish.name}
                                        </span>
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                    {/* Centre */}
                    <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-10 sm:px-16 md:px-28">
                        <p className="text-primary text-[10px] md:text-xs font-bold uppercase tracking-[0.5em] mb-3 md:mb-4">Experience</p>
                        <h2 className="font-display text-4xl sm:text-6xl md:text-8xl text-white leading-none tracking-tight">
                            THE ART
                            <span className="flex items-center justify-center gap-2 md:gap-4 text-primary mt-1 md:mt-2">
                                <span className="font-light italic text-xl sm:text-3xl md:text-5xl">OF</span>
                                <span className="font-urdu text-3xl sm:text-5xl md:text-7xl leading-normal">کڑاہی</span>
                            </span>
                        </h2>
                        <p className="hidden sm:block text-gray-400 text-sm md:text-base font-light max-w-xs md:max-w-sm mt-4 md:mt-10">
                            Fresh meat, iron karahis and a high flame. Every dish cooked to order.
                        </p>
                        <div className="hidden sm:flex items-center gap-2 md:gap-3 mt-4 md:mt-6 text-[9px] md:text-[10px] font-bold uppercase tracking-[0.2em] md:tracking-[0.3em] text-white/70">
                            <span>Halal</span>
                            <span className="w-1 h-1 rounded-full bg-primary"></span>
                            <span>Charcoal Grill</span>
                            <span className="w-1 h-1 rounded-full bg-primary"></span>
                            <span>Made Fresh</span>
                        </div>
                        <Link
                            href="/menu"
                            className="mt-4 md:mt-8 inline-flex items-center gap-3 px-6 py-2.5 md:px-8 md:py-3 rounded-full border border-white/15 text-white text-[9px] md:text-[10px] font-bold uppercase tracking-widest hover:bg-primary hover:border-primary transition-all duration-500"
                        >
                            Explore the Menu
                        </Link>
                    </div>
                </div>
            </section>

            {/* From Our Kitchen */}
            <section id="kitchen" className="bg-[#080808] relative py-16 md:py-24 border-y border-white/5">
                <div className="max-w-[1400px] mx-auto px-6 md:px-12">
                    <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 md:gap-6 mb-8 md:mb-12 md:max-w-[1080px] md:mx-auto">
                        <div>
                            <span className="text-primary font-bold tracking-[0.3em] uppercase text-xs">Behind the Fire</span>
                            <h2 className="font-display text-4xl md:text-6xl text-white mt-3">
                                From Our <span className="text-primary italic">Kitchen</span>
                            </h2>
                        </div>
                        <p className="text-gray-400 text-sm md:text-base font-light max-w-sm md:text-right">
                            No stock photos here. This is our grill, our team and our food, at 97 Wilmslow Road.
                        </p>
                    </div>

                    <div className="flex gap-5 overflow-x-auto no-scrollbar snap-x snap-mandatory -mx-6 px-6 md:mx-auto md:px-0 md:grid md:grid-cols-3 md:gap-8 md:max-w-[1080px] md:overflow-visible">
                        {[
                            { img: "/photos/charcoal-grill.jpg", pos: "object-[center_55%]", no: "01", title: "Over Live Coals", text: "Chops, tikka and chicken legs cooked over real charcoal for that smoky char." },
                            { img: "/photos/platter-skewer-serve.jpg", pos: "object-[center_55%]", no: "02", title: "Made to Order", text: "Every platter is grilled and plated fresh when you order. Allow about 25 minutes." },
                            { img: "/photos/chef-presenting-platter.jpg", pos: "object-[center_45%]", no: "03", title: "Served Sizzling", text: "Kababs arrive on the skewer, straight from the grill to your table." },
                        ].map((c) => (
                            <figure key={c.no} className="group snap-center shrink-0 w-[72vw] max-w-[300px] md:w-auto md:max-w-none">
                                <div className="relative overflow-hidden rounded-2xl border border-white/5 bg-black aspect-[4/5]">
                                    <img
                                        src={c.img}
                                        alt={c.title}
                                        loading="lazy"
                                        className={`w-full h-full object-cover ${c.pos} group-hover:scale-105 transition-transform duration-1000`}
                                    />
                                    <span className="absolute top-4 left-4 w-9 h-9 rounded-full bg-black/70 backdrop-blur border border-white/10 flex items-center justify-center text-primary text-[10px] font-bold tracking-widest">
                                        {c.no}
                                    </span>
                                </div>
                                <figcaption className="pt-4 md:pt-5">
                                    <h3 className="font-display text-xl md:text-2xl text-white italic mb-1.5">{c.title}</h3>
                                    <p className="text-gray-400 text-sm font-light leading-relaxed">{c.text}</p>
                                </figcaption>
                            </figure>
                        ))}
                    </div>
                </div>
            </section>

            {/* Visual Chronicle Gallery */}
            <section id="gallery-images" className="bg-[#050505] relative py-20 md:py-32 border-b border-white/5">
                <div className="max-w-[1400px] mx-auto px-6 md:px-12 text-center mb-16">
                    <span className="text-primary font-bold tracking-[0.3em] uppercase text-xs">Visual Chronicle</span>
                    <h2 className="font-display text-4xl md:text-7xl text-white mt-4">The Atmosphere</h2>
                </div>

                <div className="max-w-[1400px] mx-auto px-4 md:px-12 grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-6 auto-rows-[180px] md:auto-rows-[300px]">
                    <div className="col-span-2 relative group overflow-hidden rounded-xl border border-white/5">
                        <img src="/gallary4.jpg"
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt="Restaurant Interior" />
                    </div>
                    <div className="relative group overflow-hidden rounded-xl border border-white/5">
                        <img src="/gallary5.jpg"
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt="Crowd Vibe" />
                    </div>
                    <div className="relative group overflow-hidden rounded-xl border border-white/5">
                        <img src="/Gallery1.jpg"
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt="Street View" />
                    </div>
                    <div className="relative group overflow-hidden rounded-xl border border-white/5">
                        <img src="/gallary6.jpg"
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt="Food Prep" />
                    </div>
                    <div className="relative group overflow-hidden rounded-xl border border-white/5">
                        <img src="/gallary8.jpg"
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt="Dining Experience" />
                    </div>
                    <div className="col-span-2 relative group overflow-hidden rounded-xl border border-white/5">
                        <img src="/gallery2.jpg"
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt="Dining Ambience" />
                    </div>
                </div>
            </section>

            {/* Motion Series Section */}
            <section id="gallery-videos" className="bg-[#020202] relative py-16 md:py-24">
                <div className="max-w-[1400px] mx-auto px-6 md:px-12 text-center mb-10 md:mb-12">
                    <span className="text-primary font-bold tracking-[0.3em] uppercase text-xs">Live Action</span>
                    <h2 className="font-display text-4xl md:text-6xl text-white mt-4">Motion Series</h2>
                </div>

                <div className="max-w-[1400px] mx-auto px-6 md:px-12">
                    <ReelRow />
                </div>
                <div className="mt-8 md:mt-10 text-center">
                    <Link
                        href="/gallery"
                        className="inline-flex items-center gap-4 text-white/70 hover:text-white font-bold uppercase tracking-widest text-[10px] transition-colors duration-300 group"
                    >
                        More videos in the gallery
                        <span className="w-8 h-px bg-primary group-hover:w-12 transition-all duration-500"></span>
                    </Link>
                </div>
            </section>

            {/* Menu Section */}
            <section id="menu" className="py-32 bg-[#080808]">
                <div className="max-w-[1400px] mx-auto px-6 md:px-12">
                    <div className="text-center mb-24">
                        <span className="text-primary font-bold tracking-[0.3em] uppercase text-xs">
                            The Taste
                        </span>
                        <h2 className="font-display text-5xl md:text-7xl mb-4 text-white mt-2">
                            Signatures
                        </h2>
                    </div>
                    <div className="relative group">
                        <div 
                            id="signature-slider"
                            className="flex gap-8 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-10 -mx-4 px-4 md:mx-0 md:px-0"
                            style={{ scrollBehavior: 'smooth' }}
                        >
                            {signatures.map((item, idx) => (
                                <div 
                                    key={idx}
                                    className="min-w-[280px] md:min-w-[320px] lg:min-w-[350px] snap-center group/card relative bg-card-bg p-6 rounded-2xl hover:bg-[#151515] transition-colors duration-500 border border-white/5 hover:border-primary/30"
                                >
                                    <div className="w-full h-48 md:h-64 overflow-hidden rounded-xl mb-6 relative">
                                        <img
                                            src={item.image}
                                            alt={item.name}
                                            className="w-full h-full object-cover img-zoom transform scale-100 group-hover/card:scale-110 transition-transform duration-700"
                                        />
                                    </div>
                                    <FeaturedItemContent
                                        name={item.name}
                                        desc={item.desc}
                                        image={item.image}
                                        variants={item.variants}
                                    />
                                </div>
                            ))}
                        </div>

                        {/* Navigation Buttons */}
                        <button 
                            onClick={() => {
                                const slider = document.getElementById('signature-slider');
                                if (slider) slider.scrollLeft -= 400;
                            }}
                            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 z-10 hidden lg:flex shadow-glow"
                        >
                            <ChevronLeft className="w-6 h-6" />
                        </button>
                        <button 
                            onClick={() => {
                                const slider = document.getElementById('signature-slider');
                                if (slider) slider.scrollLeft += 400;
                            }}
                            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 z-10 hidden lg:flex shadow-glow"
                        >
                            <ChevronRight className="w-6 h-6" />
                        </button>
                    </div>
                    <div className="mt-20 text-center">
                        <Link
                            href="/menu"
                            className="inline-flex items-center gap-4 px-12 py-5 border border-white/10 text-white font-bold uppercase tracking-widest text-[10px] rounded-full hover:bg-white hover:text-black transition-all duration-500 group"
                        >
                            Explore Full Menu
                            <span className="w-8 h-px bg-primary group-hover:w-12 transition-all duration-500"></span>
                        </Link>
                    </div>
                </div>
            </section>

            {/* CTA: Taste the Legacy */}
            <section className="relative py-40 flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <img src="/photos/busy-dining-night.jpg"
                        className="w-full h-full object-cover grayscale brightness-[0.4]" alt="A busy evening in the Butt Karahi dining room on Wilmslow Road" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#020202] via-[#020202]/80 to-transparent"></div>
                </div>

                <div className="relative z-10 w-full max-w-4xl mx-auto px-6 text-center">
                    <div className="w-16 h-16 border border-primary/50 rounded-full flex items-center justify-center mx-auto mb-8 animate-bounce">
                        <span className="text-primary text-2xl">🍽️</span>
                    </div>
                    <h2 className="font-display text-4xl sm:text-6xl md:text-8xl text-white mb-6 leading-tight">
                        Taste the <br /><span className="text-primary italic">Legacy.</span>
                    </h2>
                    <p className="text-gray-400 text-base md:text-xl mb-10 md:mb-12 max-w-2xl mx-auto font-light">
                        Join us for an unforgettable evening of high-heat cooking, rich aromas, and the finest company.
                    </p>
                    <a href="#booking" className="inline-flex items-center gap-4 px-12 py-5 bg-white text-black font-bold uppercase tracking-widest text-sm rounded-full hover:bg-primary hover:text-white transition-all duration-500 shadow-[0_0_30px_rgba(255,255,255,0.2)] hover:shadow-[0_0_40px_rgba(228,37,43,0.6)]">
                        Book a Table
                    </a>
                </div>
            </section>

            {/* Book a Table Section */}
            <section id="booking" className="py-32 bg-[#080808] border-t border-white/5">
                <div className="max-w-[1400px] mx-auto px-6 md:px-12">
                    <div className="grid lg:grid-cols-2 gap-20 items-center">
                        <div>
                            <span className="text-primary font-bold tracking-[0.3em] uppercase text-xs">
                                Book a Table
                            </span>
                            <h2 className="font-display text-5xl md:text-7xl text-white mt-4 mb-8">
                                Reserve <br /> <span className="text-primary italic">Your Seat.</span>
                            </h2>
                            <p className="text-gray-400 text-lg font-light mb-12">
                                Gather your family, bring your friends — we&apos;ll have the table ready.
                                We cater for all group sizes and can accommodate special occasions.
                            </p>
                            <figure className="relative overflow-hidden rounded-2xl border border-white/5 mb-10 h-60 md:h-72">
                                <img
                                    src="/photos/neon-sign-night.jpg"
                                    alt="The illuminated Butt Karahi sign at 97 Wilmslow Road at night"
                                    loading="lazy"
                                    className="w-full h-full object-cover object-[center_40%]"
                                />
                                <figcaption className="absolute inset-x-0 bottom-0 bg-black/80 backdrop-blur-sm border-t border-white/10 px-6 py-4">
                                    <span className="block text-primary text-[10px] font-bold uppercase tracking-[0.3em] mb-1">Finding Us</span>
                                    <span className="font-display text-lg md:text-2xl text-white italic">Look for the red sign on the Curry Mile</span>
                                </figcaption>
                            </figure>
                            <div className="space-y-6">
                                <div className="flex items-center gap-6">
                                    <div className="w-12 h-12 rounded-full border border-primary/20 flex items-center justify-center text-primary">📍</div>
                                    <p className="text-white text-sm tracking-widest uppercase">97 Wilmslow Road, Manchester</p>
                                </div>
                                <div className="flex items-center gap-6">
                                    <div className="w-12 h-12 rounded-full border border-primary/20 flex items-center justify-center text-primary">📞</div>
                                    <div className="flex flex-col gap-2">
                                        <a href="tel:+447486662358" className="text-white text-sm tracking-widest uppercase hover:text-primary transition-colors">
                                            +44 7486 662358
                                        </a>
                                        <a
                                            href="https://wa.me/447486662358"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="text-primary text-xs tracking-widest uppercase hover:text-white transition-colors"
                                        >
                                            WhatsApp us
                                        </a>
                                    </div>
                                </div>
                                <div className="flex items-center gap-6">
                                    <div className="w-12 h-12 rounded-full border border-primary/20 flex items-center justify-center text-primary">🕐</div>
                                    <p className="text-white text-sm tracking-widest uppercase">Open Daily · Preparation ~25 Min</p>
                                </div>
                            </div>
                        </div>
                        <div>
                            <BookingForm />
                        </div>
                    </div>
                </div>
            </section>


            <Footer />
        </main>
    );
}
