"use client";

import Image from "next/image";
import { useState } from "react";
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

  return (
    <div className="brioche-gallery">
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

      <div className="brioche-gallery-frame" key={page.src}>
        <Image
          alt={page.alt}
          className="brioche-gallery-image"
          fill
          sizes="(max-width: 700px) 90vw, 52vw"
          src={page.src}
        />
        <span className="brioche-page-count">
          {String(pageIndex + 1).padStart(2, "0")} / {String(pageCount).padStart(2, "0")}
        </span>
      </div>

      <div className="brioche-gallery-controls">
        <button
          aria-label={`Previous ${category.label.toLowerCase()} page`}
          className="brioche-page-arrow"
          onClick={() => showPage(pageIndex - 1)}
          type="button"
        >
          <span aria-hidden="true">←</span> Previous
        </button>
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
        <button
          aria-label={`Next ${category.label.toLowerCase()} page`}
          className="brioche-page-arrow"
          onClick={() => showPage(pageIndex + 1)}
          type="button"
        >
          Next <span aria-hidden="true">→</span>
        </button>
      </div>
      <span aria-live="polite" className="sr-only">
        {category.label}, page {pageIndex + 1} of {pageCount}
      </span>
    </div>
  );
}
