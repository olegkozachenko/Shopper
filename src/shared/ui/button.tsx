"use client"
import { useState } from "react"
interface Props{
    text: string,
    color?: string,
    padSmall?: boolean,
    padMedium?: boolean,
    padLarge?: boolean,
    onClick?: () => void
}

export default function Button({
text, color, padSmall, padMedium, padLarge, onClick
}: Props){
    return(
        <button className="rounded-md bg-black text-white cursor-pointer hover:opacity-95" 
        style={{padding: padSmall ? '5px 25px' : padMedium ? '10px 30px' : '15px 35px', backgroundColor: color}} onClick={onClick}>
            {text}
        </button>
    )
}