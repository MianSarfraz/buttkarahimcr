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
            <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/90 to-transparent pointer-events-none"></div>
            <figcaption className="absolute left-5 bottom-5 right-16 pointer-events-none">
                <span className="block text-primary text-[10px] font-bold uppercase tracking-[0.3em] mb-1">{reel.caption}</span>
                <span className="font-display text-xl md:text-2xl text-white italic">{reel.title}</span>
            </figcaption>
            <button
                type="button"
                onClick={toggleSound}
                aria-label={muted ? "Turn sound on" : "Turn sound off"}
                className="absolute right-4 bottom-5 w-10 h-10 rounded-full bg-black/60 backdrop-blur border border-white/20 text-white flex items-center justify-center hover:bg-primary hover:border-primary transition-colors duration-300"
            >
                {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>
        </figure>
    );
}
