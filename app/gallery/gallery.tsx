"use client";

import { useEffect, useMemo, useState } from "react";
import { collection, onSnapshot, orderBy, query } from "firebase/firestore";
import { firebaseServices } from "@/src/lib/firebase";
import { CONTACT_EMAIL } from "@/src/lib/contact";
import {
  featuredProjects,
  type Project,
  type ProjectCategory,
} from "@/src/lib/projects";

const categories = ["All work", "Interiors", "Waterproofing", "Construction", "Renovation"] as const;
type Filter = "All work" | ProjectCategory;

type UploadedProject = Omit<Project, "location" | "description"> & {
  location?: string;
  description?: string;
};

export default function Gallery({ initialCategory }: { initialCategory?: string }) {
  const [activeFilter, setActiveFilter] = useState<Filter>(() =>
    categories.some((category) => category === initialCategory)
      ? (initialCategory as Filter)
      : "All work",
  );
  const [uploadedProjects, setUploadedProjects] = useState<UploadedProject[]>([]);
  const [loadError, setLoadError] = useState("");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  useEffect(() => {
    if (!firebaseServices) return;
    const projectsQuery = query(
      collection(firebaseServices.db, "projects"),
      orderBy("createdAt", "desc"),
    );
    return onSnapshot(
      projectsQuery,
      (snapshot) => {
        setUploadedProjects(
          snapshot.docs.map((projectDoc) => ({
            id: projectDoc.id,
            ...(projectDoc.data() as Omit<UploadedProject, "id">),
          })),
        );
        setLoadError("");
      },
      () => setLoadError("We couldn't load new projects just now. Please try again later."),
    );
  }, []);

  useEffect(() => {
    if (!selectedProject) return;
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") setSelectedProject(null);
    }
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [selectedProject]);

  const projects = useMemo(() => {
    const combined = [...uploadedProjects, ...featuredProjects];
    return activeFilter === "All work"
      ? combined
      : combined.filter((project) => project.category === activeFilter);
  }, [activeFilter, uploadedProjects]);

  return (
    <>
      <section aria-label="Filter projects" className="gallery-toolbar">
        <div className="filter-list" role="group" aria-label="Project category">
          {categories.map((category) => (
            <button
              aria-pressed={activeFilter === category}
              className={`filter-button${activeFilter === category ? " active" : ""}`}
              key={category}
              onClick={() => setActiveFilter(category)}
              type="button"
            >
              {category}
            </button>
          ))}
        </div>
        <a className="gallery-team-link" href="/gallery/admin">Team gallery access <span aria-hidden="true">↗</span></a>
      </section>
      {loadError && <p className="gallery-error" role="status">{loadError}</p>}
      {projects.length ? (
        <div className="gallery-grid">
          {projects.map((project, index) => (
            <button
              aria-label={`View ${project.title}`}
              className={`gallery-card gallery-card-${(index % 3) + 1}`}
              key={project.id}
              onClick={() => setSelectedProject({
                ...project,
                location: project.location ?? "ASIAN IDWC · Recent project",
                description: project.description ?? "A project thoughtfully brought to life by our team.",
              })}
              type="button"
            >
              <span
                className="gallery-image"
                role="img"
                aria-label={project.title}
                style={{ backgroundImage: `url("${project.image}")` }}
              >
                <span className="gallery-view-icon" aria-hidden="true">↗</span>
              </span>
              <span className="gallery-card-caption">
                <span><strong>{project.title}</strong><small>{project.location ?? project.category}</small></span>
                <span className="gallery-category">{project.category}</span>
              </span>
            </button>
          ))}
        </div>
      ) : (
        <p className="gallery-empty">No projects in this category just yet. Check back soon.</p>
      )}
      <p className="gallery-footnote">A selection of visual references. We&apos;ll add completed ASIAN IDWC projects here as they are ready to share.</p>
      {selectedProject && (
        <div className="project-modal-backdrop" onClick={() => setSelectedProject(null)}>
          <section
            aria-labelledby="project-modal-title"
            aria-modal="true"
            className="project-modal"
            onClick={(event) => event.stopPropagation()}
            role="dialog"
          >
            <div
              className="project-modal-image"
              role="img"
              aria-label={selectedProject.title}
              style={{ backgroundImage: `url("${selectedProject.image}")` }}
            />
            <button className="project-modal-close" onClick={() => setSelectedProject(null)} type="button" aria-label="Close project details">×</button>
            <div className="project-modal-copy">
              <span className="eyebrow">{selectedProject.category} · {selectedProject.location}</span>
              <h2 id="project-modal-title">{selectedProject.title}</h2>
              <p>{selectedProject.description}</p>
              <a className="text-link" href={`mailto:${CONTACT_EMAIL}`}>Talk to us about a project <span aria-hidden="true">↗</span></a>
            </div>
          </section>
        </div>
      )}
    </>
  );
}
