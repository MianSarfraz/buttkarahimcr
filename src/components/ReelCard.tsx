"use client";

import React, { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";

export type Reel = {
    src: string;
    poster: string;
    title: string;
    caption: string;
};

// Self-hosted vertical reels. They play muted while on screen (so they never
// autoplay with sound), pause when scrolled away, and the button turns sound on.
export const latestReels: Reel[] = [
    { src: "/reels/bk-reel-19-dec.mp4", poster: "/reels/bk-reel-19-dec.jpg", title: "If You Love Gosht", caption: "You're home" },
    { src: "/reels/bk-reel-12-dec.mp4", poster: "/reels/bk-reel-12-dec.jpg", title: "Lamb Karahi", caption: "Fresh off the flame" },
    { src: "/reels/bk-reel-4-dec.mp4", poster: "/reels/bk-reel-4-dec.jpg", title: "Winter Cravings", caption: "Straight from our kitchen" },
];

export default function ReelCard({ reel }: { reel: Reel }) {
    const videoRef = useRef<HTMLVideoElement>(null);
    const [muted, setMuted] = useState(true);

    useEffect(() => {
        const video = videoRef.current;
        if (!video) return;
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    video.play().catch(() => {});
                } else {
                    video.pause();
                }
            },
            { threshold: 0.5 }
        );
        observer.observe(video);
        return () => observer.disconnect();
    }, []);

    const toggleSound = () => {
        const video = videoRef.current;
        if (!video) return;
        // Only one reel plays with sound at a time.
        if (video.muted) {
            document.querySelectorAll<HTMLVideoElement>("video[data-reel]").forEach((v) => {
                if (v !== video) v.muted = true;
            });
            document.dispatchEvent(new CustomEvent("reel-unmuted", { detail: reel.src }));
        }
        video.muted = !video.muted;
        setMuted(video.muted);
        if (!video.muted) video.play().catch(() => {});
    };

    useEffect(() => {
        const onOtherUnmuted = (e: Event) => {
            if ((e as CustomEvent).detail !== reel.src) setMuted(true);
        };
        document.addEventListener("reel-unmuted", onOtherUnmuted);
        return () => document.removeEventListener("reel-unmuted", onOtherUnmuted);
    }, [reel.src]);

    return (
        <figure className="relative group overflow-hidden rounded-2xl aspect-[9/16] border border-white/10 hover:border-primary/50 transition-colors duration-500 bg-black">
            <video
                ref={videoRef}
                data-reel
                className="w-full h-full object-cover"
                src={reel.src}
                poster={reel.poster}
                muted
                loop
                playsInline
                preload="none"
                aria-label={`${reel.title} – Butt Karahi reel`}
            />
            <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/90 to-transparent pointer-events-none"></div>
            <figcaption className="absolute left-4 bottom-4 right-14 pointer-events-none truncate font-display text-base md:text-lg text-white italic">
                {reel.title}
            </figcaption>
            <button
                type="button"
                onClick={toggleSound}
                aria-label={muted ? "Turn sound on" : "Turn sound off"}
                className="absolute right-3 bottom-3 w-9 h-9 rounded-full bg-black/60 backdrop-blur border border-white/20 text-white flex items-center justify-center hover:bg-primary hover:border-primary transition-colors duration-300"
            >
                {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>
        </figure>
    );
}

// Compact layout: a swipeable row on phones, a narrow centred grid on larger screens.
export function ReelRow({ className = "" }: { className?: string }) {
    return (
        <div className={`flex gap-4 overflow-x-auto no-scrollbar snap-x snap-mandatory -mx-6 px-6 md:mx-auto md:px-0 md:grid md:grid-cols-3 md:gap-6 md:max-w-[820px] md:overflow-visible ${className}`}>
            {latestReels.map((reel) => (
                <div key={reel.src} className="snap-center shrink-0 w-[58vw] max-w-[240px] md:w-auto md:max-w-none">
                    <ReelCard reel={reel} />
                </div>
            ))}
        </div>
    );
}
