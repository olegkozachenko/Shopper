"use client";
import React from "react";
import { useState } from "react";
import Link from "next/link";

interface Props {
  id: number;
  price: number;
  name: string;
  className?: string;
  imageUrl: string;
  description: string;
  linkText?: string;
}

export default function ItemCard({
  className,
  imageUrl,
  id,
  name,
  price,
  description,
  linkText,
}: Props) {
  return (
    <div
      className=" flex flex-col p-6  h-[650px] max-w-[400px] min-w-[320px] transition-all 
      duration-300
      hover:ring-1
      hover:ring-black 
      hover:ring-offset-5
      
      "
    >
      <div className="">
        <Link href={`/shoes/${id}`}>
          <img className="w-[400px] h-[500px] " src={imageUrl} alt={name} />
        </Link>
      </div>

      <div
        className="flex flex-col gap-[30px] text-black p-6"
        style={{ paddingLeft: "10px" }}
      >
        <div className="flex justify-between">
          <h1 className="text-lg font-semibold mb-1 mt-3 text-start">
            {name} 
          </h1>
          <h1 className="text-lg font-semibold mb-1 mt-3 text-start text-red-600" style={{ paddingRight: "10px" }}>
             {price}
          </h1>
        </div>

        <p>{description}</p>
        <Link
          href="/catalog"
          className="text-lg font-semibold mb-1 mt-3 underline underline-offset-[7px] decoration-2"
        >
          {linkText}
        </Link>
      </div>
    </div>
  );
}
