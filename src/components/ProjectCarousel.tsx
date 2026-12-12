"use client";

import Image from "next/image";
import { useState, type KeyboardEvent } from "react";
import type { Project } from "@/data/projects";

function ArrowIcon({ direction }: { direction: "left" | "right" }) {
  return (
    <svg
      aria-hidden="true"
      className="h-5 w-5"
      fill="none"
      viewBox="0 0 24 24"
    >
      {direction === "left" ? (
        <path d="M19 12H5m0 0 7 7m-7-7 7-7" />
      ) : (
        <path d="M5 12h14m0 0-7-7m7 7-7 7" />
      )}
    </svg>
  );
}

export default function ProjectCarousel({
  projects,
  hint,
  paginationLabel,
}: {
  projects: Project[];
  hint: string;
  paginationLabel: string;
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const project = projects[activeIndex];
  const projectNumber = String(activeIndex + 1).padStart(2, "0");
  const totalProjects = String(projects.length).padStart(2, "0");

  function showProject(index: number) {
    setActiveIndex((index + projects.length) % projects.length);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) {
      return;
    }

    const target = event.target;
    if (
      target instanceof HTMLElement &&
      (target.isContentEditable || target.matches("input, textarea, select"))
    ) {
      return;
    }

    if (event.key === "ArrowLeft") {
      event.preventDefault();
      showProject(activeIndex - 1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      showProject(activeIndex + 1);
    }
  }

  return (
    <div
      aria-keyshortcuts="ArrowLeft ArrowRight"
      aria-label={`${paginationLabel}. Use Left and Right Arrow keys to switch projects.`}
      className="carousel-shell"
      onKeyDown={handleKeyDown}
      role="region"
      tabIndex={0}
    >
      <div className="carousel-grid">
        <div
          className={`project-artwork project-artwork--${project.tone}`}
          key={project.image}
        >
          <Image
            alt={project.alt}
            className="project-image"
            fill
            sizes="(max-width: 900px) 100vw, 58vw"
            src={project.image}
          />
          <span className="artwork-index">{projectNumber} / {totalProjects}</span>
        </div>

        <div className="project-caption" aria-live="polite">
          <p className="eyebrow">{project.client}</p>
          <h3 className="project-title">{project.title}</h3>
          <p className="project-category">{project.category}</p>
          <p className="project-description">{project.description}</p>

          <div className="carousel-controls">
            <div className="carousel-arrows">
              <button
                aria-label="Previous project"
                className="arrow-button"
                onClick={() => showProject(activeIndex - 1)}
                type="button"
              >
                <ArrowIcon direction="left" />
              </button>
              <button
                aria-label="Next project"
                className="arrow-button arrow-button--next"
                onClick={() => showProject(activeIndex + 1)}
                type="button"
              >
                <ArrowIcon direction="right" />
              </button>
            </div>
            <span className="carousel-hint">{hint}</span>
          </div>
        </div>
      </div>

      <div aria-label="Choose a project" className="carousel-pagination">
        <span className="pagination-label">{paginationLabel}</span>
        <div className="pagination-dots">
          {projects.map((item, index) => (
            <button
              aria-current={index === activeIndex ? "true" : undefined}
              aria-label={`Show project ${index + 1}: ${item.title}`}
              className={`pagination-dot${index === activeIndex ? " is-active" : ""}`}
              key={item.image}
              onClick={() => showProject(index)}
              type="button"
            />
          ))}
        </div>
        <span className="pagination-count">{projectNumber} <span>/</span> {totalProjects}</span>
      </div>
    </div>
  );
}
