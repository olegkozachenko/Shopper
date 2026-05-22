"use client";
import { useState } from "react";
import "../app/globals.css";
import Link from "next/link";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <header className="bg-[#ffffff] sticky top-[0]">
      <div className="flex flex-row justify-between items-center">
        <Link
          href="/"
          className="text-black font-extrabold text-[50px] no-underline"
        >
          Shopper
        </Link>
        <nav className="flex-1">
          <ul className="flex flex-row items-center justify-center gap-[60px] font-medium list-none ">
            <li>
              <Link
                href="/Mens"
                className="text-black no-underline flex items-center"                
              >
                Мужчинам
              </Link>
            </li>
            <li>
              <Link
                href="/Womans"
                className="text-black no-underline flex items-center "
              >
                Женщинам
              </Link>
            </li>
            <li>
              <Link
                href="/Kids"
                className="text-black no-underline flex items-center"
              >
                Детям
              </Link>
            </li>
            <li>
              <Link
                href="/Discount"
                className="text-black no-underline flex items-center"
              >
                Идеи
              </Link>
            </li>
            <li>
              <Link
                href="/Sales"
                className="text-red no-underline flex items-center"
              >
                Скидки
              </Link>
            </li>
          </ul>
        </nav>
        <div className="flex gap-[30px]">
          <Link
            href="/profile"
            className="relative group inline-block"
            onMouseEnter={() => setIsOpen(true)}
            onMouseLeave={() => setIsOpen(false)}
          >
            <button className="flex p-2 cursor-pointer transition-all duration-200 hover:scale-125">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="2em"
                height="2em"
                viewBox="0 0 24 24"
                strokeWidth="0"
                fill="currentColor"
                stroke="currentColor"
              >
                <path d="M12 2.5a5.5 5.5 0 0 1 3.096 10.047 9.005 9.005 0 0 1 5.9 8.181.75.75 0 1 1-1.499.044 7.5 7.5 0 0 0-14.993 0 .75.75 0 0 1-1.5-.045 9.005 9.005 0 0 1 5.9-8.18A5.5 5.5 0 0 1 12 2.5ZM8 8a4 4 0 1 0 8 0 4 4 0 0 0-8 0Z"></path>
              </svg>
            </button>
            {isOpen && (
              <div className="absolute left-1/2 -translate-x-1/2 top-[35px] pt-[10px] min-w-[380px] bg-white shadow-xl/30 border border-gray-100 rounded-xs">
                <div
                  className="p-4 border-b border-gray-100"
                  style={{ padding: "10px 10px" }}
                >
                  <p className="text-[21px]">Имя фамилия</p>
                  <p className="text-sm text-gray-500">email@example.com</p>
                </div>
                <ul
                  className="flex flex-col gap-4"
                  style={{ padding: "10px 10px" }}
                >
                  <li className="">
                    <Link href="/profile" className="text-[18px]">
                      Профиль
                    </Link>
                  </li>
                  <li className="">
                    <Link href="/promocodes" className="text-[18px]">
                      Промокоды
                    </Link>
                  </li>
                  <li className="">
                    <Link href="/" className="text-[18px]">
                      Мои заказы
                    </Link>
                  </li>
                  <li className="">
                    <Link href="/" className="text-[18px]">
                      
                    </Link>
                  </li>
                  <li className="">
                    <Link href="/" className="text-[18px]">
                      
                    </Link>
                  </li>
                  <li className="">
                    <Link href="/" className="text-[18px]">
                      
                    </Link>
                  </li>
                  <li className="">
                    <Link href="/" className="text-[18px]">
                      
                    </Link>
                  </li>
                  <li className="">
                    <Link href="/" className="text-[18px]">
                      
                    </Link>
                  </li>
                  <li className="">
                    <Link href="/" className="text-[18px]">
                      
                    </Link>
                  </li>
                </ul>
              </div>
            )}
          </Link>
          <button className="flex p-2 cursor-pointer transition-all duration-200 hover:scale-125">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="2em"
              height="2em"
              aria-hidden="true"
              viewBox="0 0 24 24"
              strokeWidth="1.5"
              fill="none"
              stroke="currentColor"
            >
              <path
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                strokeLinejoin="round"
                strokeLinecap="round"
              ></path>
            </svg>
          </button>
          <Link href="/cart">
            <button className="flex p-2 cursor-pointer transition-all duration-200 hover:scale-125">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="2em"
                height="2em"
                strokeLinejoin="round"
                strokeLinecap="round"
                viewBox="0 0 24 24"
                strokeWidth="1.5"
                fill="none"
                stroke="currentColor"
              >
                <circle r="1" cy="21" cx="9"></circle>
                <circle r="1" cy="21" cx="20"></circle>
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
              </svg>
            </button>
          </Link>
        </div>
      </div>
    </header>
  );
}
