"use client";
import { useEffect, useRef, useState } from "react";
import Checkbox from "@/shared/ui/checkbox";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const filters = [
  {
    id: "size",
    title: "Размер",
    items: [
      { name: "36" },
      { name: "37" },
      { name: "38" },
      { name: "39" },
      { name: "40" },
      { name: "41" },
      { name: "42" },
      { name: "43" },
      { name: "44" },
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
  {
    id: "color",
    title: "Цвет",
    items: [
      { name: "Красный" },
      { name: "Синий" },
      { name: "Зеленый" },
      { name: "Желтый" },
      { name: "Черный" },
      { name: "Белый" },
      { name: "Фиолетовый" },
      { name: "Оранжевый" },
      { name: "Розовый" },
    ],
  },
];

export function CategoryDropdown() {
  const dropdownRef = useRef<HTMLDivElement>(null);
  const [openedFilters, setOpenedFilters] = useState<string[]>([]);
  const [selected, setSelected] = useState<string[]>([]);

  useEffect(() => {
    const dropdown = dropdownRef.current;
    const catalog = dropdown?.closest("[data-catalog-layout]");

    if (!dropdown || !catalog) {
      return;
    }

    const pin = ScrollTrigger.create({
      trigger: catalog,
      start: "top 100px",
      end: "bottom bottom",
      pin: dropdown,
      pinSpacing: false,
      invalidateOnRefresh: true,
    });

    return () => {
      pin.kill();
    };
  }, []);

  const toggle = (name: string) => {
    setSelected((current) =>
      current.includes(name)
        ? current.filter((item) => item !== name)
        : [...current, name],
    );
  };
  return (
    <div ref={dropdownRef} className="flex w-[238px] flex-col gap-1">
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
                  isOpen
                    ? "opacity-100"
                    : "rotate-180 opacity-0 group-hover:opacity-100"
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
                        <span className="flex items-center gap-[7px]">
                          <Checkbox
                            checked={selected.includes(category.name)}
                            onChange={() => toggle(category.name)}
                          />
                          {category.name}
                        </span>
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
