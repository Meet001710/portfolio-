import { useEffect, useState } from "react";
import { supabase, isSupabaseConfigured } from "./supabaseClient";
import "./styles.css";

const projects = [
  {
    title: "VIRAR MAPPING",
    category: "Data Dashboard",
    description:
      "INFO about virar mapping project. This project is a data dashboard that visualizes various metrics and insights related to the Virar region.",
    stack: ["HTML", "CSS", "JS"],
  },
  {
    title: "ShopSmart Landing",
    category: "E-commerce",
    description:
      "A conversion-focused product page with feature sections, reviews, and strong mobile polish.",
    stack: ["React", "Responsive", "Marketing"],
  },
  
];

const skills = [
  "React.js",
  "JavaScript",
  "HTML5",
  "CSS",
  "Responsive Design",
  "GitHub",
  "UI Design",
  "Problem Solving",
];

const fallbackProfile = {
  full_name: "fluit",
  role: "coder",
  bio: "I create polished interfaces that are easy to use, fast to scan, and ready for real users across desktop and mobile.",
  email: "sankhemeet081@gmail.com",
  github_url: "https://github.com/Meet001710",
  linkedin_url: "https://www.linkedin.com/in/meet-sankhe-8b0a1b1b3/",
};

function Header() {
  return (
    <header className="site-header">
      <a className="brand" href="#home" aria-label="Portfolio home">
        <span>A</span>
        Aarid
      </a>
      <nav className="nav-links" aria-label="Primary navigation">
        <a href="#projects">Projects</a>
        <a href="#skills">Skills</a>
        <a href="#contact">Contact</a>
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-copy">
        <p className="eyebrow">React Developer Portfolio</p>
        <h1>Building clean, responsive web experiences with React.</h1>
        <p className="hero-text">
          I create polished interfaces that are easy to use, fast to scan, and
          ready for real users across desktop and mobile.
        </p>
        <div className="hero-actions">
          <a className="button primary" href="#projects">
            View Projects
          </a>
          <a className="button secondary" href="#contact">
            Contact Me
          </a>
        </div>
      </div>

      <div className="profile-panel" aria-label="Developer summary">
        <div className="avatar">AR</div>
        <div>
          <p className="panel-label">Available for</p>
          <h2>Frontend internships, freelance work, and React projects.</h2>
        </div>
        <div className="quick-stats">
          <div>
            <strong>3+</strong>
            <span>Projects</span>
          </div>
          <div>
            <strong>8</strong>
            <span>Core Skills</span>
          </div>
        </div>
      </div>
    </section>
  );
}

function SupabaseStatus({ configured }) {
  return (
    <div className={configured ? "status ready" : "status"}>
      <span />
      {configured
        ? "Supabase environment variables are configured."
        : "Add your Supabase URL and anon key in .env to connect live data."}
    </div>
  );
}

function Projects() {
  return (
    <section className="section" id="projects">
      <div className="section-heading">
        <p className="eyebrow">Selected Work</p>
        <h2>Projects</h2>
      </div>
      <div className="project-grid">
        {projects.map((project) => (
          <article className="project-card" key={project.title}>
            <p>{project.category}</p>
            <h3>{project.title}</h3>
            <span>{project.description}</span>
            <div className="tag-row">
              {project.stack.map((item) => (
                <small key={item}>{item}</small>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section className="section split-section" id="skills">
      <div className="section-heading">
        <p className="eyebrow">Toolkit</p>
        <h2>Skills</h2>
      </div>
      <div className="skill-list">
        {skills.map((skill) => (
          <span key={skill}>{skill}</span>
        ))}
      </div>
    </section>
  );
}

function Contact({ profile }) {
  return (
    <section className="contact" id="contact">
      <div>
        <p className="eyebrow">Contact</p>
        <h2>Let&apos;s build something useful.</h2>
        <p>
          This section can use Supabase profile data when your database is
          connected, with local fallback details for GitHub submission.
        </p>
      </div>
      <div className="contact-links">
        <a href={`mailto:${profile.email}`}>{profile.email}</a>
        <a href={profile.github_url} target="_blank" rel="noreferrer">
          GitHub
        </a>
        <a href={profile.linkedin_url} target="_blank" rel="noreferrer">
          LinkedIn
        </a>
      </div>
    </section>
  );
}

function App() {
  const [profile, setProfile] = useState(fallbackProfile);

  useEffect(() => {
    async function loadProfile() {
      if (!isSupabaseConfigured) {
        return;
      }

      const { data, error } = await supabase
        .from("profiles")
        .select("full_name, role, bio, email, github_url, linkedin_url")
        .limit(1)
        .maybeSingle();

      if (!error && data) {
        setProfile({ ...fallbackProfile, ...data });
      }
    }

    loadProfile();
  }, []);

  return (
    <>
      <Header />
      <main>
        <SupabaseStatus configured={isSupabaseConfigured} />
        <Hero />
        <Projects />
        <Skills />
        <Contact profile={profile} />
      </main>
      <footer>
        <p>Copyright 2026 {profile.full_name}. Built with React, Vite, and Supabase.</p>
      </footer>
    </>
  );
}

export default App;
