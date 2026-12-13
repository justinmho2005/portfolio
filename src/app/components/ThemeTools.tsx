"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useLayoutEffect, useRef } from "react";
import { typography } from "./reviewFonts";
import HomeHero from "./HomeHero";
import styles from "./ThemeTools.module.css";

const tokens = [
  "bg-primary", "bg-secondary", "bg-elevated", "accent",
  "accent-secondary", "text-primary", "text-secondary", "contrast-bg", "divider",
];

const palettes = [
  { id: "05", name: "Editorial Black & Cream",
    colors: ["#F5F3ED", "#E8E5DC", "#FCFBF8", "#AC532E", "#CB987C", "#21211F", "#696862", "#191A18", "#DCDAD4"] },
  { id: "08", name: "Parchment & Deep Navy",
    colors: ["#F2EFE6", "#E5E0D4", "#FAF8F2", "#203B53", "#A68A56", "#20282D", "#646861", "#162A3A", "#D6D1C5"] },
  { id: "09", name: "Sage & Evergreen",
    colors: ["#E8EEE6", "#D8E2D7", "#F5F7F2", "#285541", "#778861", "#202C25", "#5C6C60", "#20392D", "#C8D4C7"] },
  { id: "10", name: "Glacier & Cobalt",
    colors: ["#EAF0F5", "#DCE5EE", "#F8FAFC", "#2858A5", "#6484A3", "#192B3C", "#566879", "#14283E", "#CAD6E2"] },
  { id: "11", name: "Sandstone & Burgundy",
    colors: ["#EFE5D8", "#E1D3C3", "#FAF5EE", "#792F40", "#AF7762", "#302523", "#72635C", "#352329", "#D5C5B5"] },
  { id: "12", name: "Silver & Petrol Blue",
    colors: ["#E9EBE9", "#DADFDB", "#F6F7F5", "#205B68", "#9E7957", "#222829", "#626B6B", "#202D30", "#C9D0CD"] },
];

type Palette = (typeof palettes)[number];
const defaultPalette = palettes.find(item => item.id === "08")!;
const defaultType = typography.find(item => item.id === "02")!;
const typeKey = "portfolio-typography";

function applyTypography(id: string | null) {
  const type = typography.find(item => item.id === id) ?? defaultType;
  const body = document.body;
  body.dataset.typography = type.id;
  const values = {
    "heading-font": type.heading?.style.fontFamily,
    "body-font": type.body?.style.fontFamily,
    "heading-weight": type.weight,
    "heading-tracking": type.tracking,
    "heading-scale": type.scale,
    "heading-leading": type.leading,
    "body-weight": type.bodyWeight,
    "body-leading": type.bodyLeading,
  };
  for (const [token, value] of Object.entries(values)) {
    if (type.id === defaultType.id) body.style.removeProperty("--" + token);
    else body.style.setProperty("--" + token, String(value));
  }
  sessionStorage.setItem(typeKey, type.id);
  return type.id;
}

const storageKey = "portfolio-solid-palette";

function variables({ colors }: Palette): React.CSSProperties {
  return {
    ...Object.fromEntries(tokens.map((token, i) => ["--" + token, colors[i]])),
  };
}

function activate(id: string | null) {
  const palette = palettes.find(item => item.id === id) ?? defaultPalette;
  const root = document.documentElement;
  tokens.forEach((token, i) => root.style.setProperty("--" + token, palette.colors[i]));
  sessionStorage.setItem(storageKey, palette.id);
  return palette.id;
}

export default function ThemeTools({ children }: { children: React.ReactNode }) {
  const params = useSearchParams();
  const compare = params.has("palettes");
  const typeSelect = useRef<HTMLSelectElement>(null);
  const select = useRef<HTMLSelectElement>(null);
  const tools = useRef<HTMLDetailsElement>(null);

  useLayoutEffect(() => {
    const footer = document.querySelector("footer.footer");
    const panel = tools.current;
    if (!footer || !panel) return;
    const observer = new IntersectionObserver(([entry]) => {
      panel.classList.toggle(styles.nearFooter, entry.isIntersecting);
    });
    observer.observe(footer);
    return () => observer.disconnect();
  }, [compare]);

  useLayoutEffect(() => {
    const id = activate(params.get("palette") ?? sessionStorage.getItem(storageKey));
    if (params.has("palette")) {
      const url = new URL(window.location.href);
      url.searchParams.delete("palette");
      window.history.replaceState(null, "", url);
    }
    // Earlier versions saved option 00 even when the picker was never used.
    if (sessionStorage.getItem(typeKey) === "00" && !sessionStorage.getItem("portfolio-type-selected")) {
      sessionStorage.removeItem(typeKey);
    }
    const type = applyTypography(sessionStorage.getItem(typeKey));
    if (typeSelect.current) typeSelect.current.value = type;
    if (select.current) select.current.value = id;
  }, [params]);

  if (compare) return (
    <main className={styles.comparison}>
      <h1>Compare palettes</h1>
      <div className={styles.grid}>
        {palettes.map(palette => (
          <article key={palette.id} data-palette={palette.id} style={variables(palette)}>
            <header>
              <h2>{palette.id} — {palette.name}</h2>
              <Link href="/" onClick={() => activate(palette.id)}>Use palette {palette.id} →</Link>
            </header>
            <div className={styles.preview} inert>
              <HomeHero includeId={false} />
            </div>
            <ul>
              {palette.colors.map((value, i) => (
                <li key={tokens[i]}>
                  <span style={{ background: value }} />
                  {tokens[i].replaceAll("-", " ")}
                  <code>{value}</code>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </main>
  );

  return (
    <>
      {children}
      <details ref={tools} className={styles.tools}>
        <summary>Design</summary>
        <label htmlFor="palette">Color palette</label>
        <select id="palette" ref={select} defaultValue={defaultPalette.id} aria-label="Site palette"
          onChange={event => activate(event.target.value)}>
          {palettes.map(({ id, name }) => <option key={id} value={id}>{id} — {name}</option>)}
        </select>
        <label htmlFor="typography">Typography</label>
        <select id="typography" ref={typeSelect} defaultValue={defaultType.id}
          onChange={event => {
            sessionStorage.setItem("portfolio-type-selected", "true");
            applyTypography(event.target.value);
          }}>
          {typography.map(({ id, name }) => <option key={id} value={id}>{id} — {name}</option>)}
        </select>
        <Link href="/?palettes">Compare all six palettes</Link>
      </details>
    </>
  );
}
