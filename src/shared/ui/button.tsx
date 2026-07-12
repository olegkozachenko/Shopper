"use client"
import { useState } from "react"
interface Props{
    text: string,
    onClick?: () => void
}

export default function Button({
text, onClick
}: Props){
    return(
        <button className="rounded-md bg-black text-white cursor-pointer hover:opacity-95" 
        style={{padding: '5px 25px'}} onClick={onClick}>
            {text}
        </button>
    )
}