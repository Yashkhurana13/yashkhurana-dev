import { site } from "@/content/site";
import { projects } from "@/content/projects";
import { Arrow, ServiceIcon } from "@/components/icons";
import { WorkGrid } from "@/components/work-grid";
import { Contact } from "@/components/site-shell";
import { Reveal } from "@/components/reveal";

export default function Home() {
  return (
    <main id="main" className="container">
      <section className="hero" aria-labelledby="hero-heading">
        <p className="availability">
          <span aria-hidden="true" />
          {site.hero.eyebrow}
        </p>
        <h1 id="hero-heading">
          {site.hero.heading}
          <br />
          <em>{site.hero.accent}</em>
        </h1>
        <p className="hero-intro">{site.hero.intro}</p>
        <div className="hero-actions">
          <a className="button" href={site.emailUrl}>
            Email me
            <Arrow diagonal />
          </a>
          <a className="button button-secondary" href={site.resumeUrl}>
            Download resume
            <Arrow diagonal />
          </a>
          <a className="work-jump" href="#work">
            See my work<span aria-hidden="true">↓</span>
          </a>
        </div>
      </section>
      <div className="skills-strip" aria-label="Technologies I work with">
        <ul>
          {site.skills.map((skill) => (
            <li key={skill}>{skill}</li>
          ))}
        </ul>
      </div>
      <section
        id="work"
        className="work-section section"
        aria-labelledby="work-heading"
        data-reveal
      >
        <h2 id="work-heading">
          Selected work<span className="section-dot">.</span>
        </h2>
        <WorkGrid projects={projects} />
      </section>
      <section
        id="strengths"
        className="services-section section"
        aria-labelledby="strengths-heading"
        data-reveal
      >
        <h2 id="strengths-heading">What I bring to a team</h2>
        <div className="services-grid">
          {site.strengths.map((strength) => (
            <article key={strength.title}>
              <div className="service-icon">
                <ServiceIcon kind={strength.symbol} />
              </div>
              <h3>{strength.title}</h3>
              <p>{strength.description}</p>
            </article>
          ))}
        </div>
      </section>
      <section
        id="about"
        className="about-section section"
        aria-labelledby="about-heading"
        data-reveal
      >
        <div>
          <p className="eyebrow">A little about the person behind the work</p>
          <h2 id="about-heading">
            Hi, I’m Yash<span className="section-dot">.</span>
          </h2>
        </div>
        <p className="about-copy">{site.about}</p>
      </section>
      <Contact />
      <Reveal />
    </main>
  );
}
