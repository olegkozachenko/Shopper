"use client"
import React from "react"
import Link from "next/link"

interface Props{
    name: string;
    iconUrl: string;
    linkText?: string;
}

export default function CategoryCard({
    name, iconUrl, linkText
}: Props){
    return(
        <div className="flex flex-row  items-center justify-between  max-w-[300px] min-w-[300px]  min-h-[150px] cursor-pointer
            transition-all 
            duration-300
            hover:ring-1
            hover:ring-black 
            hover:ring-offset-3
        ">
            <div className="text-lg font-semibold">
                <Link href={name} style={{ padding: "0px 10px"}}>{name}</Link>
            </div>
            <div className="">
                <img className="w-[150px] h-[150px] " src={iconUrl} alt="" />
            </div>
            
        </div>
    )
}