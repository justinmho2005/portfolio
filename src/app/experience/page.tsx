import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import SectionHeader from "../components/SectionHeader";
import { experience } from "../../data/experience";
import { experiencePhotos } from "../../data/experiencePhotos";

export const metadata: Metadata = { title: "Experience | Justin Ho", description: "Co-op experience in embedded software, verification, and distributed software systems." };

const roles = [{ id: "fresenius", year: "2026" }, { id: "charles-river", year: "2025" }];

export default function Page() {
  return <><SectionHeader active="Experience" /><main id="main-content" tabIndex={-1} className="journey-page">
    <section className="journey-hero">
      <div className="page-shell"><p className="section-kicker">Experience</p><h1>Where I&apos;ve <span>worked.</span></h1><p>So far, I&apos;ve worked on a Java development environment at Charles River and embedded software verification at Fresenius.</p><a href="#fresenius" className="journey-down" aria-label="Explore co-op experience">↓</a></div>
    </section>
    <div className="page-shell journey-roles">{experience.map((job, index) => {
      const role = roles[index];
      return <article id={role.id} key={role.id} className="journey-role">
        <div className="journey-overview">
          <figure className={`journey-photo journey-photo--${index}`}><Image src={experiencePhotos[job.company].src} alt={experiencePhotos[job.company].alt} fill unoptimized sizes="(max-width: 760px) 100vw, 460px" /><div className="journey-year"><strong>{role.year}</strong><span>Co-op</span></div><figcaption><a href={experiencePhotos[job.company].source} target="_blank" rel="noreferrer">{experiencePhotos[job.company].credit}</a></figcaption></figure>
          <div className="journey-role-copy"><p className="section-kicker">0{index + 1} / Work experience</p><h2>{job.role}</h2><h3>{job.company}</h3><div className="journey-meta"><span>{job.location}</span><span>{job.period}</span></div><p>{job.summary}</p><div className="tag-row">{job.tags.map(tag => <span key={tag}>{tag}</span>)}</div><a className="text-link text-link--light" href={`#${role.id}-focus`}>Explore the work ↓</a></div>
        </div>
        <div id={`${role.id}-focus`} className="journey-focus">
          <section><div><h3>What I worked on</h3><ul>{job.focus.map(item => <li key={item}>{item}</li>)}</ul></div></section>
        </div>
        {job.story && <div className="journey-story">
          <section><p className="section-kicker">Challenge & approach</p><h3>A connected development environment</h3><p>{job.story.challenge}</p></section>
          <section><p className="section-kicker">Verification</p><h3>Checking the integration</h3><p>{job.story.testing}</p></section>
          <section><p className="section-kicker">What I learned</p><h3>Working inside a larger software system</h3><p>{job.story.learning}</p></section>
        </div>}
      </article>;
    })}</div>
    <section className="journey-interests"><div className="page-shell"><p className="section-kicker">Outside engineering</p><p>When I&apos;m away from class or work, I&apos;m usually golfing, following sports, or looking for a trail to hike.</p></div></section>
    <section className="journey-cta"><div className="page-shell"><div><p className="section-kicker">02 / Next step</p><h2>Let’s build what’s next.</h2><p>Interested in my experience or want to talk about engineering?</p></div><div className="hero__actions"><Link href="/contact" className="button button--primary">Get in touch →</Link><Link href="/projects" className="button button--secondary">Explore projects →</Link></div></div></section>
  </main><footer className="footer"><div className="page-shell footer__inner"><p>© 2026 Justin Ho</p><Link href="/#top">Back to Home ↑</Link></div></footer></>;
}

