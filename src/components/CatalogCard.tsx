"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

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
    <article
      className={`w-[230px] text-black ${className} transition-all 
      duration-300
      hover:ring-1
      hover:ring-black 
      hover:ring-offset-5`}
    >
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
