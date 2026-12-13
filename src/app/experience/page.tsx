import type { Metadata } from "next";
import Image from "next/image";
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
      const photo = experiencePhotos[job.company];
      const image = photo.portrait ?? photo;
      return <article id={role.id} key={role.id} className="journey-role">
        <div className="journey-overview">
          <figure className={photo.portrait ? "journey-photo journey-photo--portrait" : "journey-photo"}>
            <Image src={image.src} alt={image.alt} fill unoptimized={!!photo.source}
              sizes="(max-width: 760px) 100vw, (max-width: 1228px) 40vw, 472px" />
            <div className="journey-year"><strong>{role.year}</strong><span>Co-op</span></div>
            {photo.source && (
              <figcaption><a href={photo.source} target="_blank" rel="noreferrer">{photo.credit}</a></figcaption>
            )}
          </figure>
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
  </main></>;
}

