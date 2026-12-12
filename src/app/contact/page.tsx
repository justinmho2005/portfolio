import type { Metadata } from "next";
import Link from "next/link";
import SectionHeader from "../components/SectionHeader";
import styles from "./contact.module.css";
import { contact } from "../../data/contact";

export const metadata: Metadata = { title: "Contact | Justin Ho", description: "Connect with Justin Ho about engineering, projects, and future opportunities." };
type IconKind = "email" | "linkedin" | "github";
function Icon({ kind }: { kind: IconKind }) {
  if (kind === "linkedin") return <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4 2a2 2 0 1 0 0 4 2 2 0 0 0 0-4M2 8h4v14H2zm7 0h4v2c1-2 3-3 5-2 3 0 4 2 4 6v8h-4v-8c0-2-1-3-2-3-2 0-3 1-3 3v8H9z" /></svg>;
  if (kind === "github") return <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 1a11 11 0 0 0-3.5 21.4c.5.1.7-.2.7-.5v-2c-3 .7-3.6-1.3-3.6-1.3-.5-1.3-1.2-1.6-1.2-1.6-1-.7.1-.7.1-.7 1.1.1 1.7 1.1 1.7 1.1 1 .1 1.5 1.5 3 .9.1-.7.4-1.2.7-1.5-2.4-.3-4.9-1.2-4.9-5.4 0-1.2.4-2.2 1.1-3-.1-.3-.5-1.4.1-3 0 0 .9-.3 3 1.1a10.4 10.4 0 0 1 5.5 0c2.1-1.4 3-1.1 3-1.1.6 1.6.2 2.7.1 3 .7.8 1.1 1.8 1.1 3 0 4.2-2.5 5.1-4.9 5.4.4.3.7 1 .7 2v3c0 .3.2.6.7.5A11 11 0 0 0 12 1" /></svg>;
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M2 5h20v14H2z M2 5l10 8L22 5" /></svg>;
}
const channels = [
  { title: "Email", icon: "email" as const, description: "The quickest way to reach me.", action: "Send an email", href: contact.emailHref, detail: contact.email },
  { title: "LinkedIn", icon: "linkedin" as const, description: "Connect professionally.", action: "View LinkedIn", href: contact.linkedin, detail: "linkedin.com/in/JustinMHo" },
  { title: "GitHub", icon: "github" as const, description: "Browse my public code.", action: "View GitHub", href: contact.github, detail: "github.com/justinmho2005" },
];
export default function Page() {
  return <><SectionHeader active="Contact" /><main id="main-content" tabIndex={-1} className={styles.page}>
    <section className={styles.hero}><div className="page-shell"><p className={styles.label}>Contact</p><h1>Let&apos;s <span>connect.</span></h1><p className={styles.lead}>I&apos;m open to conversations about engineering opportunities, project work, or anything else you&apos;d like to ask about my experience.</p></div></section>
    <section className={styles.connect}><div className="page-shell"><p className={styles.label}>Get in touch</p><h2>Choose a way to reach me.</h2><div className={styles.channels}>{channels.map((channel, index) => <article className={styles.channel} key={channel.title}><div className={styles.channelIcon}><Icon kind={channel.icon} /></div><h3>{channel.title}</h3><p>{channel.description}</p><a className={styles.channelDetail} href={channel.href} target={index === 0 ? undefined : "_blank"} rel={index === 0 ? undefined : "noreferrer"}>{channel.detail}</a><a className={index === 0 ? styles.primary : styles.outline} href={channel.href} target={index === 0 ? undefined : "_blank"} rel={index === 0 ? undefined : "noreferrer"}>{channel.action}<span aria-hidden="true"> ↗</span></a></article>)}</div>
      <div className={styles.directLinks}><a href={contact.phoneHref}>Phone: {contact.phone}</a><a href={contact.portfolioRepository} target="_blank" rel="noreferrer">Portfolio source code ↗</a></div>
      <aside className={styles.resume}><div><h3>Looking for my resume?</h3><p>See an overview of my experience, education, skills, and projects. Email me if you need a PDF copy.</p></div><Link href="/resume" className={styles.outline}>View resume page →</Link></aside>
    </div></section>
  </main><footer className="footer"><div className="page-shell footer__inner"><p>© 2026 Justin Ho</p><Link href="/#top">Back to Home ↑</Link></div></footer></>;
}

