"use client";

import React from "react";

const bubbles = [
  {
    className: "h-[44rem] w-[44rem] left-[-10rem] top-[8rem]",
    color: "253, 179, 157",
    opacity: 0.34,
    duration: "22s",
    delay: "0s",
  },
  {
    className: "h-[38rem] w-[38rem] right-[-8rem] top-[12rem]",
    color: "242, 198, 253",
    opacity: 0.32,
    duration: "28s",
    delay: "-7s",
  },
  {
    className: "h-[34rem] w-[34rem] left-[24%] bottom-[-10rem]",
    color: "251, 191, 36",
    opacity: 0.26,
    duration: "26s",
    delay: "-12s",
  },
  {
    className: "hidden h-[32rem] w-[32rem] right-[18%] bottom-[4rem] sm:block",
    color: "253, 179, 157",
    opacity: 0.22,
    duration: "31s",
    delay: "-16s",
  },
  {
    className: "hidden h-[28rem] w-[28rem] left-[46%] top-[-8rem] lg:block",
    color: "242, 198, 253",
    opacity: 0.22,
    duration: "34s",
    delay: "-20s",
  },
];

export default function BubblesBackground() {
  return (
    <div className="optimized-bubbles pointer-events-none fixed inset-0 -z-10 overflow-hidden [contain:paint]">
      {bubbles.map((bubble, index) => (
        <span
          key={index}
          className={`absolute rounded-full ${bubble.className}`}
          style={{
            backgroundImage:
              `radial-gradient(circle, rgba(${bubble.color}, ${bubble.opacity}) 0%, rgba(${bubble.color}, ${bubble.opacity}) 38%, rgba(${bubble.color}, 0) 72%)`,
            animation: `bubble-drift ${bubble.duration} ease-in-out ${bubble.delay} infinite`,
            transform: "translate3d(0, 0, 0)",
            willChange: "transform, opacity",
          }}
        />
      ))}

      <style jsx global>{`
        @keyframes bubble-drift {
          0% {
            transform: translate3d(0, 12px, 0) scale(1);
            opacity: 0.7;
          }
          50% {
            transform: translate3d(18px, -18px, 0) scale(1.04);
            opacity: 0.9;
          }
          100% {
            transform: translate3d(0, 12px, 0) scale(1);
            opacity: 0.7;
          }
        }

        @media (max-width: 767px) {
          @keyframes bubble-drift {
            0% {
              transform: translate3d(0, 8px, 0) scale(1);
              opacity: 0.55;
            }
            50% {
              transform: translate3d(10px, -10px, 0) scale(1.02);
              opacity: 0.75;
            }
            100% {
              transform: translate3d(0, 8px, 0) scale(1);
              opacity: 0.55;
            }
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .optimized-bubbles span {
            animation: none !important;
          }
        }
      `}</style>
    </div>
  );
}
