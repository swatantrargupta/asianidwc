import Link from "next/link";
import { CONTACT_EMAIL } from "@/src/lib/contact";
import { featuredProjects } from "@/src/lib/projects";

const services = [
  {
    number: "01",
    title: "Interiors",
    text: "Personal, practical interiors that feel like you — from a single room to a complete home.",
    icon: "✳",
    href: "/gallery?category=Interiors",
  },
  {
    number: "02",
    title: "Waterproofing",
    text: "Proactive protection for terraces, bathrooms and walls, delivered with care and expertise.",
    icon: "⌁",
    href: "/gallery?category=Waterproofing",
  },
  {
    number: "03",
    title: "Construction",
    text: "Reliable planning and quality craftsmanship to take your project from ground up to move-in.",
    icon: "⌂",
    href: "/gallery?category=Construction",
  },
  {
    number: "04",
    title: "Renovation",
    text: "Thoughtful updates that make the most of the home you already love.",
    icon: "↗",
    href: "/gallery?category=Renovation",
  },
];

const steps = [
  ["01", "Let's listen", "Tell us what you have in mind. We start with your home, your needs and your budget."],
  ["02", "Let's plan", "Get a clear, considered plan — materials, timings and next steps included."],
  ["03", "Let's make it", "Our team brings every detail to life, keeping you in the loop along the way."],
];

function Arrow() {
  return <span aria-hidden="true">↗</span>;
}

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <span className="eyebrow"><span className="eyebrow-dot" /> YOUR HOME, THOUGHTFULLY TAKEN CARE OF</span>
          <h1>Make room<br />for <em>better living.</em></h1>
          <p className="hero-description">
            Beautiful interiors. Dependable waterproofing. Quality construction.
            One good team to help you make a home you love.
          </p>
          <div className="hero-actions">
            <a className="button button-dark" href={`mailto:${CONTACT_EMAIL}`}>
              Start a conversation <Arrow />
            </a>
            <Link className="text-link" href="/gallery">
              See what we do <Arrow />
            </Link>
          </div>
          <div className="hero-note">
            <span className="hero-note-icon">✳</span>
            <span>Good work starts with a good conversation.</span>
          </div>
        </div>
        <div className="hero-visual" role="img" aria-label="Warm, sunlit modern living room">
          <div className="hero-visual-label">
            <span>MADE FOR THE WAY YOU LIVE</span>
            <span className="hero-visual-index">01 — 04</span>
          </div>
          <div className="hero-image-caption">
            <span>Homes with a little more heart.</span>
            <span aria-hidden="true">↘</span>
          </div>
          <span aria-hidden="true" className="hero-image-decoration">A</span>
        </div>
        <div className="hero-scroll"><span /> SCROLL TO EXPLORE</div>
      </section>

      <section aria-label="Our promise" className="promise-strip">
        <span>DESIGNED WITH CARE</span><span className="promise-star">✳</span>
        <span>BUILT TO LAST</span><span className="promise-star">✳</span>
        <span>PEOPLE FIRST, ALWAYS</span><span className="promise-star">✳</span>
        <span>MADE FOR REAL LIFE</span>
      </section>

      <section className="section services-section" id="services">
        <div className="section-heading">
          <div>
            <span className="eyebrow">A GOOD PLACE TO START</span>
            <h2>Everything your home needs.<br /><em>All under one roof.</em></h2>
          </div>
          <p>
            No juggling contractors or crossed wires. Just one experienced team,
            looking after the details from first idea to final finish.
          </p>
        </div>
        <div className="service-grid">
          {services.map((service) => (
            <Link className="service-card" href={service.href} key={service.number}>
              <div className="service-card-top">
                <span>{service.number}</span><span className="service-icon">{service.icon}</span>
              </div>
              <h3>{service.title}</h3>
              <p>{service.text}</p>
              <span className="service-link">Explore service <Arrow /></span>
            </Link>
          ))}
        </div>
      </section>

      <section className="story-section" id="about">
        <div className="story-image" role="img" aria-label="Natural materials and warm finishes in a contemporary home">
          <span className="story-image-tag">THOUGHTFUL BY DESIGN</span>
        </div>
        <div className="story-copy">
          <span className="eyebrow">A HOME IS MORE THAN A PROJECT</span>
          <h2>We think about the<br />way <em>you live.</em></h2>
          <p>
            The best spaces aren&apos;t just beautiful in a photograph. They work
            on a busy Monday, feel welcoming at the end of the day and stand up
            to the little things life throws at them.
          </p>
          <p>
            That&apos;s why we bring design, construction and waterproofing
            together: thoughtful from the inside out, and built to last.
          </p>
          <Link className="text-link" href="/#approach">A little more about us <Arrow /></Link>
          <span className="story-stamp">MADE<br />WITH<br /><i>care</i></span>
        </div>
      </section>

      <section className="section work-section">
        <div className="section-heading">
          <div>
            <span className="eyebrow">A LITTLE INSPIRATION</span>
            <h2>A little space<br /><em>for inspiration.</em></h2>
          </div>
          <Link className="text-link work-all-link" href="/gallery">See all our work <Arrow /></Link>
        </div>
        <div className="featured-grid">
          {featuredProjects.slice(0, 3).map((project, index) => (
            <Link className={`featured-card featured-card-${index + 1}`} href="/gallery" key={project.id}>
              <div className="project-image" style={{ backgroundImage: `url("${project.image}")` }}>
                <span className="project-open" aria-label="View project">↗</span>
              </div>
              <div className="featured-caption">
                <div><h3>{project.title}</h3><span>Sample imagery · {project.category}</span></div>
                <span className="project-number">0{index + 1}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="approach-section" id="approach">
        <div className="approach-heading">
          <span className="eyebrow eyebrow-light">STRAIGHTFORWARD, FROM START TO FINISH</span>
          <h2>Good things happen<br />when we <em>work together.</em></h2>
          <p>We keep it considered, collaborative and clear — every step of the way.</p>
        </div>
        <div className="steps-grid">
          {steps.map(([number, title, text]) => (
            <article className="step" key={number}>
              <span className="step-number">{number}</span>
              <span aria-hidden="true" className="step-arrow">↗</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="cta-section">
        <div className="cta-decoration" aria-hidden="true">A.</div>
        <div>
          <span className="eyebrow">YOUR NEXT CHAPTER STARTS HERE</span>
          <h2>Have a home project<br />on your <em>mind?</em></h2>
          <p>Tell us a little about it. We&apos;d love to hear what you&apos;re dreaming up.</p>
        </div>
        <a className="button button-light" href={`mailto:${CONTACT_EMAIL}`}>
          Let&apos;s talk about it <Arrow />
        </a>
      </section>
    </>
  );
}
