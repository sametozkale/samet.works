import { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { Liquid } from "liquid-gooey";

const PAGES = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/resources", label: "Resources" },
  { href: "/books", label: "Books" },
  { href: "/photos", label: "Photos" },
];

const BUTTON = 36;
const PILL = 132;
const STEP = 58;
const STAGE_W = 200;
// Room under the circle so the gooey stroke and shadow are not clipped by the SVG edge.
const BLEED = 20;
const STAGE_H = BUTTON + PAGES.length * STEP + 12 + BLEED;
const ORIGIN_LEFT = (STAGE_W - BUTTON) / 2;
const ORIGIN_TOP = STAGE_H - BUTTON - BLEED;
const CENTER_SHIFT = (PILL - BUTTON) / 2;
const MOVE = { duration: 480, ease: "cubic-bezier(0.22, 1, 0.36, 1)" };

function isActive(href) {
  const path = window.location.pathname;
  if (href === "/") return path === "/" || path === "/index.html";
  return path === href || path.startsWith(href + "/");
}

function Menu() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return undefined;
    const root = document.getElementById("mobile-gooey-root");
    function onPointerDown(event) {
      if (root && root.contains(event.target)) return;
      setOpen(false);
    }
    function onKeyDown(event) {
      if (event.key === "Escape") setOpen(false);
    }
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <>
      <style>{`
        #mobile-gooey-root {
          position: fixed;
          left: 50%;
          bottom: calc(24px - ${BLEED}px);
          z-index: 1000;
          width: ${STAGE_W}px;
          height: ${STAGE_H}px;
          transform: translateX(-50%);
          pointer-events: none;
        }
        .mgn-toggle,
        .mgn-link {
          display: flex;
          align-items: center;
          justify-content: center;
          box-sizing: border-box;
          height: ${BUTTON}px;
          margin: 0;
          padding: 0;
          border: 0;
          border-radius: 999px;
          background: transparent;
          color: #17181A;
          font-family: "Open Runde", sans-serif;
          font-size: 14px;
          font-weight: 500;
          line-height: 1;
          text-decoration: none;
          white-space: nowrap;
          overflow: hidden;
          cursor: pointer;
        }
        .mgn-toggle {
          width: ${BUTTON}px;
        }
        .mgn-link {
          width: ${BUTTON}px;
          transition: width ${MOVE.duration}ms ${MOVE.ease};
        }
        .mgn-link.is-open {
          width: ${PILL}px;
        }
        .mgn-link span {
          opacity: 0;
          transition: opacity 140ms ease;
        }
        .mgn-link.is-open span {
          opacity: 1;
          transition-delay: 80ms;
        }
        .mgn-link.is-active,
        .mgn-link.is-active:hover {
          color: #0089FF !important;
        }
        .mgn-icon {
          display: block;
          width: 16px;
          height: 16px;
          overflow: visible;
        }
        .mgn-icon path {
          fill: none;
          stroke: currentColor;
          stroke-width: 1.5;
          stroke-linecap: round;
          transform-box: fill-box;
          transform-origin: center;
          transition: transform ${MOVE.duration}ms ${MOVE.ease}, opacity 180ms ease;
        }
        .mgn-icon-top { transform: translateY(-3.5px); }
        .mgn-icon-bot { transform: translateY(3.5px); }
        .mgn-icon.is-open .mgn-icon-top { transform: rotate(45deg); }
        .mgn-icon.is-open .mgn-icon-bot { transform: rotate(-45deg); }
        .mgn-icon.is-open .mgn-icon-mid {
          opacity: 0;
          transform: scaleX(0.2);
        }
        @media (prefers-reduced-motion: reduce) {
          .mgn-icon path { transition: none; }
        }
      `}</style>
      <Liquid
        blur={6}
        contrast={18}
        fill="#fff"
        shadow="0 0 0 1px #e5e7eb, 0 4px 12px rgba(0,0,0,.08)"
        style={{ width: STAGE_W, height: STAGE_H }}
      >
        {PAGES.map((page, index) => {
          const fromBottom = PAGES.length - 1 - index;
          const active = isActive(page.href);
          return (
            <Liquid.Item
              key={page.href}
              radius={BUTTON / 2}
              x={open ? -CENTER_SHIFT : 0}
              y={open ? -STEP * (fromBottom + 1) : 0}
              transition={MOVE}
              delay={fromBottom * 40}
              style={{
                position: "absolute",
                left: ORIGIN_LEFT,
                top: ORIGIN_TOP,
                pointerEvents: open ? "auto" : "none",
              }}
            >
              <a
                id={index === 0 ? "mgn-fan" : undefined}
                className={"mgn-link" + (open ? " is-open" : "") + (active ? " is-active" : "")}
                href={page.href}
                aria-current={active ? "page" : undefined}
                tabIndex={open ? 0 : -1}
                aria-hidden={open ? undefined : "true"}
                style={{ transitionDelay: `${fromBottom * 40}ms` }}
              >
                <span>{page.label}</span>
              </a>
            </Liquid.Item>
          );
        })}
        <Liquid.Item
          radius={BUTTON / 2}
          style={{
            position: "absolute",
            left: ORIGIN_LEFT,
            top: ORIGIN_TOP,
            zIndex: 2,
            pointerEvents: "auto",
          }}
        >
          <button
            type="button"
            className="mgn-toggle"
            aria-expanded={open}
            aria-controls="mgn-fan"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
          >
            <svg className={"mgn-icon" + (open ? " is-open" : "")} viewBox="0 0 16 16" aria-hidden="true">
              <path className="mgn-icon-top" d="M3.2 8h9.6" />
              <path className="mgn-icon-mid" d="M3.2 8h9.6" />
              <path className="mgn-icon-bot" d="M3.2 8h9.6" />
            </svg>
          </button>
        </Liquid.Item>
      </Liquid>
    </>
  );
}

const rootEl = document.getElementById("mobile-gooey-root");
if (rootEl) createRoot(rootEl).render(<Menu />);
