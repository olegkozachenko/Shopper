"use client"
import React from "react"
import Link from "next/link"

interface Props{
    name?: string;
    iconUrl?: string;
}

export default function CategoryCard({
    name, iconUrl,
}: Props){
    return(
        <div className="flex flex-row bg-[#bbbbbb] max-w-[300px] min-w-[300px]  min-h-[150px]">
            <div className="">
                <p>{name}</p>
            </div>
            <div className="">
                <img className="" src={iconUrl} alt={name} />
            </div>
        </div>
    )
}