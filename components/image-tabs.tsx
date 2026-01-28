"use client";

import Image from "next/image";
import { useState, useEffect } from "react";

export default function ImageTabs() {
  const [activeTab, setActiveTab] = useState(0);
  const images = [
    {
      id: "organize",
      src: "/hero-images/hero1.png",
      title: "Organize Applications",
    },
    { id: "hired", src: "/hero-images/hero2.png", title: "Get Hired" },
    { id: "boards", src: "/hero-images/hero3.png", title: "Manage Boards" },
  ];

  // Auto-advance slides every 5 seconds with smooth easing
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveTab((prev) => (prev + 1) % images.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mx-auto max-w-6xl">
        {/* Auto-playing Slideshow with Fade Edges */}
        <div className="relative">
          {/* Main Image Container */}
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-white/10 to-white/5 dark:from-white/8 dark:to-white/3 backdrop-blur-2xl shadow-2xl ring-1 ring-white/20 dark:ring-white/10">
            <div className="relative overflow-hidden rounded-3xl bg-black/40 dark:bg-black/60 backdrop-blur-lg aspect-video">
              <Image
                src={images[activeTab].src}
                alt={images[activeTab].title}
                width={1200}
                height={800}
                className="w-full h-full object-cover transition-opacity duration-1000 ease-in-out"
                priority
                unoptimized
              />

              {/* Dark overlay gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />

              {/* Side fade/shadow effects - left */}
              <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-black/40 via-black/20 to-transparent" />

              {/* Side fade/shadow effects - right */}
              <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-black/40 via-black/20 to-transparent" />
            </div>
          </div>

          {/* Slide Title Overlay */}
          <div className="absolute bottom-8 left-8 z-10">
            <p className="text-white text-3xl font-bold bg-white/10 dark:bg-white/5 backdrop-blur-xl px-8 py-4 rounded-2xl inline-block border border-white/20 dark:border-white/10 shadow-xl transition-opacity duration-1000 ease-in-out">
              {images[activeTab].title}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
