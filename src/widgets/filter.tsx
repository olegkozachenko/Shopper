"use client";

import { useState } from "react";

const filters = [
  {
    id: "shoes",
    title: "Обувь",
    items: [
      { name: "Обувь1" },
      { name: "Обувь2" },
      { name: "Обувь3" },
      { name: "Обувь4" },
      { name: "Обувь5" },
      { name: "Обувь6" },
      { name: "Обувь7" },
      { name: "Обувь8" },
      { name: "Обувь9" },
    ],
  },
  {
    id: "burgers",
    title: "Бургеры",
    items: [
      { name: "Бургеры1" },
      { name: "Бургеры2" },
      { name: "Бургеры3" },
      { name: "Бургеры4" },
      { name: "Бургеры5" },
      { name: "Бургеры6" },
      { name: "Бургеры7" },
      { name: "Бургеры8" },
      { name: "Бургеры9" },
    ],
  },
];

export function CategoryDropdown() {
  const [openedFilters, setOpenedFilters] = useState<string[]>([]);

  return (
    <div className="flex w-[238px] flex-col gap-1">
      {filters.map((filter) => {
        const isOpen = openedFilters.includes(filter.id);

        return (
          <div key={filter.id}>
            <button
              aria-expanded={isOpen}
              className={`group flex h-[36px] w-full cursor-pointer items-center justify-between rounded-md text-left transition-all duration-200 ${
                isOpen
                  ? "bg-black text-white"
                  : "bg-white text-black hover:bg-[#eaeaea]"
              }`}
              onClick={() =>
                setOpenedFilters((current) =>
                  current.includes(filter.id)
                    ? current.filter((id) => id !== filter.id)
                    : [...current, filter.id],
                )
              }
              style={{ padding: "0px 12px" }}
              type="button"
            >
              <span className="text-[20px] font-semibold">{filter.title}</span>
              <svg
                aria-hidden="true"
                className={`h-4 w-4 shrink-0 transition-all duration-200 ${
                  isOpen ? "opacity-100" : "rotate-180 opacity-0 group-hover:opacity-100"
                }`}
                fill="none"
                viewBox="0 0 24 24"
              >
                <path
                  d="m6 15 6-6 6 6"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.8"
                />
              </svg>
            </button>

            {isOpen ? (
              <div style={{ padding: "10px 20px" }}>
                <ul className="flex flex-col gap-[13px]">
                  {filter.items.map((category) => (
                    <li key={category.name}>
                      <button
                        className="flex w-full items-baseline gap-[11px] text-left text-[15px] leading-[1.15] text-neutral-950"
                        type="button"
                      >
                        <span>{category.name}</span>
                        <span className="text-[13px] text-neutral-400" />
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}
