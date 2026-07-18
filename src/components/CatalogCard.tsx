"use client";

import Image from "next/image";
import Link from "next/link";

interface Props {
  id: number;
  price: number;
  name: string;
  imageUrl: string;
  brand?: string;
  className?: string;
}

function formatPrice(price: number) {
  return new Intl.NumberFormat("ru-RU").format(price);
}

export default function CatalogCard({
  brand = "adidas Originals",
  className = "",
  id,
  imageUrl,
  name,
  price,
}: Props) {
  return (
    <article className={`w-[230px] text-black ${className}`}>
      <div className="relative h-[334px] w-full bg-[#f1f1f1]">
        <Link
          aria-label={name}
          className="flex h-full w-full items-center justify-center"
          href={`/shoes/${id}`}
        >
          <Image
            alt={name}
            className="h-auto w-[190px] object-contain"
            height={190}
            src={imageUrl}
            width={190}
          />
        </Link>

        {/* <button
          aria-label="Добавить в избранное"
          className="absolute right-[8px] top-[10px] flex h-6 w-6 items-center justify-center text-white drop-shadow-[0_1px_1px_rgba(0,0,0,0.35)]"
          type="button"
        >
          <svg
            aria-hidden="true"
            className="h-[22px] w-[22px]"
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              d="M12 21s-7.2-4.4-9.4-9.2C.9 8 .9 4.5 3.7 2.7 6.1 1.2 9 1.9 12 5c3-3.1 5.9-3.8 8.3-2.3 2.8 1.8 2.8 5.3 1.1 9.1C19.2 16.6 12 21 12 21Z"
              stroke="#bdbdbd"
              strokeLinejoin="round"
              strokeWidth="1.4"
            />
          </svg>
        </button> */}

      </div>

      <div className="pt-[11px] text-[13px] leading-tight">
          <span className="text-[17px] font-bold">
            {formatPrice(price)} ₽
          </span>
        </div>

        <div className="mt-[8px]">
          <p>{brand}</p>
          <p>{name}</p>
        </div>
      
    </article>
  );
}
