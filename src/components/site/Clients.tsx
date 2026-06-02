import React, { useRef, useEffect, useState } from "react";
import { motion } from "framer-motion";
import reliance from "@/assets/clients/reliance.png";
import gail from "@/assets/clients/gail.png";
import ioc from "@/assets/clients/ioc.png";
import hpcl from "@/assets/clients/hpcl.png";
import bpcl from "@/assets/clients/bpcl.png";
import lt from "@/assets/clients/lt.png";
import ntpc from "@/assets/clients/ntpc.png";

const clients = [
  { name: "Indian Oil", src: ioc },
  { name: "HPCL", src: hpcl },
  { name: "BPCL", src: bpcl },
  { name: "Reliance Industries", src: reliance },
  { name: "Larsen & Toubro", src: lt },
  { name: "NTPC", src: ntpc },
  { name: "GAIL", src: gail },
];

export function Clients() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [isInteracting, setIsInteracting] = useState(false);

  // References to keep slider physics math efficient & high-performance during mousemove/touchmove
  const velocityRef = useRef(0);
  const isDownRef = useRef(false);
  const startXRef = useRef(0);
  const lastXRef = useRef(0);
  const lastTimeRef = useRef(0);
  const scrollLeftStartRef = useRef(0);

  // Replicate the clients array to support a seamless continuous infinite scroll
  const carouselClients = [...clients, ...clients, ...clients, ...clients];

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    let rafId: number;
    const friction = 0.95; // momentum damping factor

    const tick = () => {
      if (isDownRef.current) {
        // Position is handled directly by mousemove / touchmove to stay tightly coupled to the pointer
      } else if (Math.abs(velocityRef.current) > 0.05) {
        // Inertia phase (momentum decay when finger/mouse is released)
        el.scrollLeft += velocityRef.current * 16; // scale by frame delta
        velocityRef.current *= friction;

        // Infinite loop wrapping mechanism inside inertia
        const singleSetWidth = el.scrollWidth / 4;
        if (el.scrollLeft >= singleSetWidth * 2) {
          el.scrollLeft -= singleSetWidth;
        } else if (el.scrollLeft <= 0) {
          el.scrollLeft += singleSetWidth;
        }
      } else {
        // Normal continuous perpetual quiet scroll
        el.scrollLeft += 0.7;

        // Infinite loop wrapping mechanism inside auto-scroll
        const singleSetWidth = el.scrollWidth / 4;
        if (el.scrollLeft >= singleSetWidth * 2) {
          el.scrollLeft -= singleSetWidth;
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafId);
    };
  }, []);

  const handleDragStart = (clientX: number) => {
    const el = scrollRef.current;
    if (!el) return;
    isDownRef.current = true;
    setIsInteracting(true);
    startXRef.current = clientX;
    lastXRef.current = clientX;
    lastTimeRef.current = Date.now();
    scrollLeftStartRef.current = el.scrollLeft;
    velocityRef.current = 0; // clear any residual velocity
  };

  const handleDragMove = (clientX: number) => {
    if (!isDownRef.current) return;
    const el = scrollRef.current;
    if (!el) return;

    const dx = clientX - startXRef.current;
    el.scrollLeft = scrollLeftStartRef.current - dx;

    // Track instant velocity on pointer migration
    const now = Date.now();
    const dt = now - lastTimeRef.current;
    if (dt > 10) {
      const instantVelocity = (lastXRef.current - clientX) / dt;
      // Filter velocity to avoid sudden spikes
      velocityRef.current = velocityRef.current * 0.35 + instantVelocity * 0.65;
      lastXRef.current = clientX;
      lastTimeRef.current = now;
    }
  };

  const handleDragEnd = () => {
    if (!isDownRef.current) return;
    isDownRef.current = false;

    // Cap velocity limit to avoid excessive ultra-speed rolling
    const maxSpeed = 10;
    velocityRef.current = Math.max(-maxSpeed, Math.min(maxSpeed, velocityRef.current));

    // Release state after a small delay
    setTimeout(() => {
      setIsInteracting(false);
    }, 1500);
  };

  // Mouse event wrappers
  const handleMouseDown = (e: React.MouseEvent) => {
    handleDragStart(e.pageX);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDownRef.current) {
      e.preventDefault();
      handleDragMove(e.pageX);
    }
  };

  const handleMouseUpOrLeave = () => {
    handleDragEnd();
  };

  // Touch event wrappers
  const handleTouchStart = (e: React.TouchEvent) => {
    if (e.touches.length > 0) {
      handleDragStart(e.touches[0].clientX);
    }
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (e.touches.length > 0) {
      handleDragMove(e.touches[0].clientX);
    }
  };

  const handleTouchEnd = () => {
    handleDragEnd();
  };

  return (
    <section id="clients" className="py-24 lg:py-28 bg-surface">
      <style>{`
        .scroller-no-scrollbar::-webkit-scrollbar {
          display: none;
        }
      `}</style>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-end">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5"
          >
            <span className="text-[11px] font-medium uppercase tracking-[0.25em] text-text-muted">
              (07) Partners
            </span>
            <h2 className="mt-6 font-display text-4xl sm:text-5xl text-navy leading-[1.05]">
              Trusted by India's
              <br />
              <em className="italic text-cobalt">core industries.</em>
            </h2>
          </motion.div>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-6 lg:col-start-7 text-text-muted text-base lg:text-lg max-w-xl"
          >
            For more than two decades, our equipment has supported safety
            and supply at refineries, power plants, research labs and EPC majors
            across India.
          </motion.p>
        </div>
      </div>

      <div className="mt-16 relative overflow-hidden select-none">
        <div className="pointer-events-none absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-surface to-transparent z-10" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-surface to-transparent z-10" />

        <div
          ref={scrollRef}
          onMouseDown={handleMouseDown}
          onMouseLeave={handleMouseUpOrLeave}
          onMouseUp={handleMouseUpOrLeave}
          onMouseMove={handleMouseMove}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          className="scroller-no-scrollbar flex gap-16 sm:gap-24 overflow-x-auto whitespace-nowrap items-center py-4 cursor-grab active:cursor-grabbing"
          style={{
            scrollbarWidth: "none",
            msOverflowStyle: "none",
          }}
        >
          {carouselClients.map((c, i) => (
            <div
              key={c.name + i}
              className="shrink-0 flex items-center justify-center h-20 sm:h-24"
            >
              <img
                src={c.src}
                alt={`${c.name} logo`}
                loading="lazy"
                draggable={false}
                referrerPolicy="no-referrer"
                className="h-full w-auto max-w-[180px] object-contain opacity-90 hover:opacity-100 hover:scale-105 transition-all duration-500"
              />
            </div>
          ))}
        </div>
      </div>

      <p className="mt-12 text-xs uppercase tracking-[0.22em] text-text-muted text-center">
        Among 200+ enterprise clients · Pan-India delivery
      </p>
    </section>
  );
}
