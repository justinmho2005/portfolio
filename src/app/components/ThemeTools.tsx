"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useLayoutEffect, useRef } from "react";
import HomeHero from "./HomeHero";
import styles from "./ThemeTools.module.css";

const tokens = [
  "bg-primary", "bg-secondary", "bg-elevated", "accent",
  "accent-secondary", "text-primary", "text-secondary", "contrast-bg",
];

const palettes = [
  { id: "01", name: "Midnight Navy & Copper",
    colors: ["#101820", "#1B2834", "#293845", "#D18B5B", "#E8BC98", "#F4F2EE", "#A7B2BD", "#F3F0EA"] },
  { id: "02", name: "Graphite & Forest Green",
    colors: ["#151816", "#202923", "#2C3830", "#91B69A", "#39775A", "#F0F2EE", "#A5B0A7", "#F2F3EC"] },
  { id: "03", name: "Charcoal & Electric Blue",
    colors: ["#111418", "#1B2027", "#292F38", "#5B9CF5", "#A5C7F8", "#F2F4F7", "#9DA7B3", "#F4F6F8"] },
  { id: "05", name: "Editorial Black & Cream",
    colors: ["#F5F3ED", "#E8E5DC", "#FCFBF8", "#AC532E", "#CB987C", "#21211F", "#696862", "#191A18"] },
  { id: "06", name: "Slate & Muted Teal",
    colors: ["#131C22", "#1E2B33", "#2D3D46", "#65B5AE", "#A6D5CE", "#F1F5F4", "#A1B2BA", "#EEF3F2"] },
  { id: "07", name: "Obsidian & Amber",
    colors: ["#141414", "#202020", "#2C2C2A", "#D5A052", "#E8CA94", "#F3F1EB", "#AAA9A4", "#F0EDE5"] },
];

type Palette = (typeof palettes)[number];
const storageKey = "portfolio-solid-palette";

function variables({ id, colors }: Palette): React.CSSProperties {
  return {
    colorScheme: id === "05" ? "light" : "dark",
    ...Object.fromEntries(tokens.map((token, i) => ["--" + token, colors[i]])),
  };
}

function activate(id: string | null) {
  const palette = palettes.find(item => item.id === id) ?? palettes.find(item => item.id === "05")!;
  const root = document.documentElement;
  root.style.colorScheme = palette.id === "05" ? "light" : "dark";
  tokens.forEach((token, i) => root.style.setProperty("--" + token, palette.colors[i]));
  sessionStorage.setItem(storageKey, palette.id);
  return palette.id;
}

export default function ThemeTools({ children }: { children: React.ReactNode }) {
  const compare = useSearchParams().has("palettes");
  const select = useRef<HTMLSelectElement>(null);

  useLayoutEffect(() => {
    const id = activate(sessionStorage.getItem(storageKey));
    if (select.current) select.current.value = id;
  }, [compare]);

  if (compare) return (
    <main className={styles.comparison}>
      <h1>Compare palettes</h1>
      <div className={styles.grid}>
        {palettes.map(palette => (
          <article key={palette.id} data-palette={palette.id} style={variables(palette)}>
            <header>
              <h2>{palette.id} · {palette.name}</h2>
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
      <details className={styles.tools}>
        <summary>Palette</summary>
        <select ref={select} defaultValue="05" aria-label="Site palette"
          onChange={event => activate(event.target.value)}>
          {palettes.map(({ id, name }) => <option key={id} value={id}>{id} · {name}</option>)}
        </select>
        <Link href="/?palettes">Compare all six</Link>
      </details>
    </>
  );
}
