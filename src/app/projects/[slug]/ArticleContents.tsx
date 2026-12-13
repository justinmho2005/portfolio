"use client";

import { useEffect, useState } from "react";
import styles from "./article.module.css";

export type ContentsItem = { id: string; title: string };

export default function ArticleContents({ items }: { items: ContentsItem[] }) {
  const [active, setActive] = useState("");

  useEffect(() => {
    const sections = items.map(({ id }) => document.getElementById(id));
    function update() {
      const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      // Several end sections can share the same maximum scroll position.
      const target = sections.find(section => section?.id === window.location.hash.slice(1));
      if (atEnd && target && target.getBoundingClientRect().top >= 0) {
        setActive(target.id);
        return;
      }
      const visible = sections.filter(section => section && section.getBoundingClientRect().top <= Math.max(110, window.innerHeight * .28));
      setActive(atEnd ? items[items.length - 1].id : visible.at(-1)?.id ?? "");
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    window.addEventListener("hashchange", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      window.removeEventListener("hashchange", update);
    };
  }, [items]);

  return (
    <aside className={styles.rail}>
      <nav aria-label="On this page">
        <p>On this page</p>
        {items.map(({ id, title }) => (
          <a key={id} href={`#${id}`} aria-current={id === active ? "location" : undefined}>{title}</a>
        ))}
      </nav>
    </aside>
  );
}
