import React from "react";
import { Link } from "react-router-dom";

export const Logo = ({ size = "normal", to = "/" }) => {
  const isLarge = size === "large";

  const content = (
    <div className="flex items-center gap-2.5 sm:gap-3 select-none">
      <style>{`
        @media (max-width: 450px) {
          .logo-title-text {
            font-size: 1rem !important;
            line-height: 1.25rem !important;
          }
          .logo-sub-text {
            font-size: 0.55rem !important;
          }
          .logo-svg-icon {
            width: 1.75rem !important;
            height: 1.75rem !important;
          }
        }
      `}</style>

      {/* Stacked books with graduation cap SVG matching the screenshot */}
      <div className="relative flex items-center justify-center">
        <svg
          className={`logo-svg-icon ${isLarge ? "w-14 h-14" : "w-10 h-10"} text-sky-800 transition-all`}
          viewBox="0 0 64 64"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Graduation cap */}
          <path
            d="M32 6L6 18L32 30L58 18L32 6Z"
            fill="#0f172a"
            stroke="#1e3a8a"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M48 24.5V36C48 40.5 40.8 44 32 44C23.2 44 16 40.5 16 36V24.5"
            stroke="#0f172a"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M58 18V32"
            stroke="#eab308"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <circle cx="58" cy="33" r="2.5" fill="#eab308" />

          {/* Stacked Books underneath */}
          <path
            d="M14 43L32 49L50 43V47L32 53L14 47V43Z"
            fill="#38bdf8"
            stroke="#0284c7"
            strokeWidth="1.5"
          />
          <path
            d="M12 49L32 56L52 49V53L32 60L12 53V49Z"
            fill="#0284c7"
            stroke="#0369a1"
            strokeWidth="1.5"
          />
        </svg>
      </div>

      <div className="flex flex-col">
        <div className="flex items-center">
          <span
            className={`logo-title-text ${
              isLarge ? "text-3xl" : "text-2xl"
            } font-extrabold tracking-wider text-sky-900 font-serif`}
          >
            PERFECT
          </span>
          <span
            className={`logo-title-text ${
              isLarge ? "text-3xl" : "text-2xl"
            } font-extrabold tracking-wider text-amber-500 font-serif ml-1 sm:ml-1.5`}
          >
            LEARN
          </span>
        </div>
        <span className="logo-sub-text text-[10px] tracking-widest uppercase font-semibold text-slate-500 -mt-0.5 sm:-mt-1">
          LearnEase Pro LMS
        </span>
      </div>
    </div>
  );

  return to ? <Link to={to}>{content}</Link> : content;
};

export default Logo;
