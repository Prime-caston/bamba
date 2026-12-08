"use client";

import Image from "next/image";
import { useState } from "react";

type CategoryId = "social" | "menu";

const categories: {
  id: CategoryId;
  label: string;
  pages: { src: string; alt: string }[];
}[] = [
  {
    id: "social",
    label: "Social campaign",
    pages: [
      {
        src: "/work/brioche-social-1.jpg",
        alt: "Brioche social campaign: Not Another Day at the Office, with cherries and coffee",
      },
      {
        src: "/work/brioche-social-2.jpg",
        alt: "Brioche social campaign: Not Another Day at the Office, with coffee and an orange drink",
      },
      {
        src: "/work/brioche-social-3.jpg",
        alt: "Brioche social campaign: Not Another Day at the Office, with coffee and a fruit drink",
      },
    ],
  },
  {
    id: "menu",
    label: "Catering menu",
    pages: [
      {
        src: "/work/brioche-menu-1.jpg",
        alt: "Brioche catering menu page with a selection of savory dishes and prices",
      },
      {
        src: "/work/brioche-menu-2.jpg",
        alt: "Brioche catering menu page featuring small plates and catering selections",
      },
      {
        src: "/work/brioche-menu-3.jpg",
        alt: "Brioche catering menu page with additional dishes and menu prices",
      },
      {
        src: "/work/brioche-menu-4.jpg",
        alt: "Brioche catering menu page with pastry and beverage selections",
      },
    ],
  },
];

export default function BriocheGallery() {
  const [categoryId, setCategoryId] = useState<CategoryId>("social");
  const [pageIndex, setPageIndex] = useState(0);
  const category = categories.find((item) => item.id === categoryId)!;
  const page = category.pages[pageIndex];
  const pageCount = category.pages.length;

  function selectCategory(id: CategoryId) {
    setCategoryId(id);
    setPageIndex(0);
  }

  function showPage(index: number) {
    setPageIndex((index + pageCount) % pageCount);
  }

  return (
    <div className="brioche-gallery">
      <div aria-label="Brioche project categories" className="brioche-categories" role="group">
        {categories.map((item) => (
          <button
            aria-pressed={item.id === categoryId}
            className={`brioche-category${item.id === categoryId ? " is-active" : ""}`}
            key={item.id}
            onClick={() => selectCategory(item.id)}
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
