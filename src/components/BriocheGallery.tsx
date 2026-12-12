"use client";

import Image from "next/image";
import { useState, type KeyboardEvent } from "react";
import type { GalleryCategory } from "@/data/site";

export default function BriocheGallery({
  categories,
}: {
  categories: GalleryCategory[];
}) {
  const [categoryIndex, setCategoryIndex] = useState(0);
  const [pageIndex, setPageIndex] = useState(0);
  const category = categories[categoryIndex];
  const page = category.pages[pageIndex];
  const pageCount = category.pages.length;

  function selectCategory(index: number) {
    setCategoryIndex(index);
    setPageIndex(0);
  }

  function showPage(index: number) {
    setPageIndex((index + pageCount) % pageCount);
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
      showPage(pageIndex - 1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      showPage(pageIndex + 1);
    }
  }

  return (
    <div
      aria-keyshortcuts="ArrowLeft ArrowRight"
      aria-label="Brioche image gallery. Use Left and Right Arrow keys to switch pages."
      className="brioche-gallery"
      onKeyDown={handleKeyDown}
      role="region"
      tabIndex={0}
    >
      <div aria-label="Brioche project categories" className="brioche-categories" role="group">
        {categories.map((item, index) => (
          <button
            aria-pressed={index === categoryIndex}
            className={`brioche-category${index === categoryIndex ? " is-active" : ""}`}
            key={item.label}
            onClick={() => selectCategory(index)}
            type="button"
          >
            <span>{item.label}</span>
            <span className="brioche-category-count">
              {String(item.pages.length).padStart(2, "0")} pages
            </span>
          </button>
        ))}
      </div>

      <div className="brioche-gallery-frame">
        <Image
          alt={page.alt}
          className="brioche-gallery-image"
          fill
          key={page.src}
          sizes="(max-width: 700px) 90vw, 52vw"
          src={page.src}
        />
        <div aria-label="Gallery image navigation" className="image-navigation" role="group">
          <button
            aria-label={`Previous ${category.label.toLowerCase()} page`}
            className="image-nav-button"
            onClick={() => showPage(pageIndex - 1)}
            type="button"
          >
            <span aria-hidden="true">←</span>
          </button>
          <button
            aria-label={`Next ${category.label.toLowerCase()} page`}
            className="image-nav-button"
            onClick={() => showPage(pageIndex + 1)}
            type="button"
          >
            <span aria-hidden="true">→</span>
          </button>
        </div>
        <span className="brioche-page-count">
          {String(pageIndex + 1).padStart(2, "0")} / {String(pageCount).padStart(2, "0")}
        </span>
      </div>

      <div className="brioche-gallery-controls">
        <div aria-label={`${category.label} pages`} className="brioche-page-dots">
          {category.pages.map((item, index) => (
            <button
              aria-current={index === pageIndex ? "true" : undefined}
              aria-label={`Show ${category.label.toLowerCase()} page ${index + 1}`}
              className={`brioche-page-dot${index === pageIndex ? " is-active" : ""}`}
              key={item.src}
              onClick={() => showPage(index)}
              type="button"
            />
          ))}
        </div>
      </div>
      <span aria-live="polite" className="sr-only">
        {category.label}, page {pageIndex + 1} of {pageCount}
      </span>
    </div>
  );
}
