"use client";

/**
 * A restrained, cartographic field that lives *behind* the watch for the
 * wayfinding act. The route line is drawn by the master scroll timeline.
 */
export default function MapBackdrop() {
  return (
    <div
      data-map
      aria-hidden="true"
      className="invisible pointer-events-none fixed inset-0 z-[0] opacity-0"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_55%_45%,#151515_0%,#050505_55%,#000_78%)]" />

      <svg
        viewBox="0 0 1600 900"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full"
      >
        <g stroke="#1b1b1b" strokeWidth="1" fill="none">
          <path d="M-100 220 H1700" />
          <path d="M-100 470 H1700" />
          <path d="M-100 690 H1700" />
          <path d="M260 -100 V1000" />
          <path d="M700 -100 V1000" />
          <path d="M1080 -100 V1000" />
          <path d="M1380 -100 V1000" />
          <path d="M-100 90 H1700" strokeDasharray="2 6" />
          <path d="M900 -100 V1000" strokeDasharray="2 6" />
        </g>

        <g stroke="#232323" strokeWidth="1" fill="none">
          <path d="M40 300 L240 470 L240 800" />
          <path d="M1200 60 L1200 380 L1560 380" />
          <path d="M700 220 L900 90" />
          <path d="M1080 690 L1300 830" />
        </g>

        {/* blocks */}
        <g fill="#111111" stroke="#1e1e1e">
          <rect x="300" y="250" width="360" height="180" rx="2" />
          <rect x="740" y="510" width="300" height="140" rx="2" />
          <rect x="1120" y="420" width="220" height="230" rx="2" />
        </g>

        {/* the route */}
        <path
          data-route
          d="M120 810 C 320 810 380 700 380 560 C 380 430 520 420 650 420 C 830 420 900 340 1010 300 C 1150 250 1280 260 1420 210"
          fill="none"
          stroke="#f4f4f4"
          strokeWidth="2.5"
          strokeLinecap="round"
          pathLength={1000}
          strokeDasharray="1000"
          strokeDashoffset="1000"
        />

        <g data-route-dot opacity="0">
          <circle cx="1420" cy="210" r="7" fill="#f4f4f4" />
          <circle
            cx="1420"
            cy="210"
            r="20"
            fill="none"
            stroke="#f4f4f4"
            strokeOpacity="0.35"
            strokeWidth="1"
          />
        </g>

        <g data-route-start opacity="0">
          <circle cx="120" cy="810" r="5" fill="#f4f4f4" />
          <circle
            cx="120"
            cy="810"
            r="16"
            fill="none"
            stroke="#f4f4f4"
            strokeOpacity="0.25"
            strokeWidth="1"
          />
        </g>
      </svg>

      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_35%,rgba(0,0,0,0.85)_100%)]" />
    </div>
  );
}
