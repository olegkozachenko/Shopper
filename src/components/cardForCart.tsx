"use client";
import Checkbox from "@/shared/ui/checkbox";
import { useState } from "react";
interface Props {
  text: string;
  imageUrl: string;
  colorItem?: string;
  price?: number;
  checked: boolean;
  onCheckedChange: () => void;
}

export default function CardForCart({
  text,
  imageUrl,
  colorItem,
  price,
  checked,
  onCheckedChange,
}: Props) {
  return (
    <div className="">
      
      <div
        className="flex flex-row gap-[15px] transition-all w-full
                duration-300
                hover:ring-1
                hover:ring-black 
                hover:ring-offset-5"
      >
        <Checkbox
            checked={checked}
            onChange={onCheckedChange}
        />
        <img src={imageUrl} alt="item" className="w-[250px] h-[250px]" />
        <div className="flex flex-col w-full">
          <div className="flex justify-between">
            <h1 className="text-[21px]">{text} x</h1>
            <p className="text-[21px]"> {price} ₽</p>
          </div>
          <p className="text-[18px] ">42,5 RUS (9,5 UK) · {colorItem}</p>
        </div>
      </div>
    </div>
  );
}
