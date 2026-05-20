"use client"
import React from "react"
import Link from "next/link"

interface Props{
    name: string;
    iconUrl?: string;
}

export default function CategoryCard({
    name, iconUrl,
}: Props){
    return(
        <div className="flex flex-row bg-[#bbbbbb] max-w-[300px] min-w-[300px]  min-h-[150px] cursor-pointer
            transition-all 
            duration-200
            hover:scale-105
        ">
            <div className="flex">
                <Link href={name}/>
            </div>
            <div className="flex">
                <img className="" src={iconUrl} alt={name} />
            </div>
        </div>
    )
}