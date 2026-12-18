import HeaderLens from "./HeaderLens";
import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import StarMark from "../experience/StarMark";
import styles from "../../styles/navigation.module.css";

const links = [
  { href: "#be", label: "Meet Aetheria" },
  { href: "#workspaces", label: "What it does" },
  { href: "#review", label: "How it works" },
  { href: "#questions", label: "Questions" },
];

export default function Header({ motionControl }: {
  motionControl: { paused: boolean; toggle: () => void };
}) {
  const [menu, setMenu] = useState<"closed" | "hover" | "pinned">("closed");
  const open = menu !== "closed";
  const headerRef = useRef<HTMLElement>(null);
  const menuRef = useRef<HTMLButtonElement>(null);
  const hoverTimer = useRef<number>();
  const hoverArea = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    function outside(event: PointerEvent) {
      if (
        event.target instanceof Node &&
        !headerRef.current?.contains(event.target)
      )
        setMenu("closed");
    }
    function escape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMenu("closed");
        menuRef.current?.focus();
      }
    }
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [open]);
  useEffect(() => () => window.clearTimeout(hoverTimer.current), []);

  return (
    <header className={`site-header ${styles.clear}`} ref={headerRef}>
      <HeaderLens/>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <a href="#be" className="brand" aria-label="Aetheria AI home">
        <StarMark className="brand-icon" />
        <span data-brand-name>
          Aetheria
          <span className="brand-dot" aria-hidden="true">
            ✳
          </span>
        </span>
      </a>
      <nav className="desktop-nav" aria-label="Main navigation">
        {links.map((link) => (
          <a
            key={link.href}
            href={link.href}
          >
            {link.label}
          </a>
        ))}
      </nav>
      <div className="header-actions">
          <a className="small-cta" href="#roles">
            Try a role
          </a>
      </div>
      <div className={styles.menuArea} ref={hoverArea}
        onPointerEnter={() => window.clearTimeout(hoverTimer.current)}
        onPointerLeave={(event) => {
          if (event.pointerType !== "mouse") return;
          window.clearTimeout(hoverTimer.current);
          hoverTimer.current = window.setTimeout(() => {
            if (hoverArea.current?.contains(document.activeElement)) return;
            setMenu((state) => state === "hover" ? "closed" : state);
          }, 150);
        }}
        onBlur={(event) => {
          if (event.relatedTarget instanceof Node && event.currentTarget.contains(event.relatedTarget)) return;
          setMenu((state) => state === "hover" ? "closed" : state);
        }}
      >
        <button
          className="menu-toggle"
          ref={menuRef}
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          onPointerEnter={(event) => {
            if (event.pointerType !== "mouse" || !window.matchMedia("(any-hover: hover)").matches) return;
            setMenu((state) => state === "closed" ? "hover" : state);
          }}
          onClick={() => setMenu((state) => state === "pinned" ? "closed" : "pinned")}
        >
          <span className={styles.menuIcons} aria-hidden="true">
            <Menu />
            <X />
          </span>
        </button>
        <nav
          id="mobile-navigation"
          className={`mobile-nav liquid-glass-menu${open ? " is-open" : ""}`}
          data-glass-menu="compact"
          aria-label="More options"
          aria-hidden={!open}
          ref={(element) => { if (element) element.inert = !open; }}
        >
          <div className="liquid-glass-items">
            {links.map((link) => (
              <a
                href={link.href}
                key={link.href}
                onClick={() => setMenu("closed")}
              >
                {link.label}
              </a>
            ))}
            <button type="button" className="nav-motion-toggle" onClick={motionControl.toggle}>
              {motionControl.paused ? "Resume ambient motion" : "Pause ambient motion"}
            </button>

          </div>
        </nav>
      </div>
    </header>
  );
}

