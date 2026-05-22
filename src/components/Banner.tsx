"use client";
import Link from "next/link";

interface Props {
  smallIconUrlF?: string;
  smallIconUrlS?: string;
  smallTextF?: string;
  smallSpanTextF?: string;
  smallTextS?: string;
  smallSpanTextS?: string;
  largeIconUrl?: string;
  largeText?: string;
  largeSpan?: string;
  isReverse?: boolean,
}

export default function Banner({
  smallIconUrlF,
  smallIconUrlS,
  smallTextF,
  smallSpanTextF,
  smallTextS,
  smallSpanTextS,
  largeIconUrl,
  largeText,
  largeSpan,
  isReverse=false,
}: Props) {
  return (
    <div className="flex ">
      <div className={`flex ${isReverse ? 'flex-row-reverse' : 'flex-row'} gap-[30px]`}>
        {/* Два микрочела в столбец*/}
        <div className="flex flex-col">
          <Link href="/" className="block ">
            <div
              className="group transition-all duration-300 hover:brightness-90"
              style={{ paddingBottom: "26.5px" }}
            >
              <img
                src={smallIconUrlF}
                alt=""
                className="w-[280px] h-[230px] "
              />
              <p className="text-[21px] font-medium block group-hover:text-gray-400 transition-all duration-300">
                {smallTextF}
              </p>

              <div className="relative w-full overflow-hidden">
                <span className="text-[21px] font-medium text-gray-400 block group-hover:-translate-y-10 transition-all duration-300">
                  {smallSpanTextF}
                </span>

                <span className="absolute top-10 left-0 group-hover:top-0 transition-all duration-300 text-lg  inline-flex items-center gap-1">
                  —————————— <span className="text-[14px] font-medium text-gray-400 ">Купить</span>
                </span>
              </div>
            </div>
          </Link>
          {/* маленький имаге*/}
          <Link href="/" className="block">
            <div
              className="group transition-all duration-300 hover:brightness-90 cursor-pointer"
              style={{ paddingBottom: "26.5px" }}
            >
              <img
                src={smallIconUrlS}
                alt=""
                className="w-[280px] h-[230px]"
              />
              <p className="text-[21px] font-medium block group-hover:text-gray-400 transition-all duration-300">
                {smallTextS}
              </p>
              <div className="relative w-full overflow-hidden">
                <span className="text-[21px] font-medium text-gray-500 block group-hover:-translate-y-10 transition-all duration-300">
                  {smallSpanTextS}
                </span>

                <span className="absolute top-10 left-0 group-hover:top-0 transition-all duration-300 text-lg  inline-flex items-center gap-1">
                  —————————— <span className="text-[14px] font-medium text-gray-400 ">Купить</span>
                </span>
              </div>
            </div>
          </Link>
        </div>
          {/* большой имаге */}
          <Link href="/" className="block">
            <div
              className="group transition-all duration-300 hover:brightness-90 cursor-pointer"
              style={{ paddingBottom: "26.5px" }}
            >
              <img
                src={largeIconUrl}
                alt=""
                className="w-[900px] h-[550px]"
              />
              <p className="text-[21px] font-medium block group-hover:text-gray-400 transition-all duration-300">
                {largeText}
              </p>

              <div className="relative w-full overflow-hidden">
                <span className="text-[21px] font-medium text-gray-500 block group-hover:-translate-y-10 transition-all duration-300">
                  {largeSpan}
                </span>

               <span className="absolute top-10 left-0 group-hover:top-0 transition-all duration-300 text-lg  inline-flex items-center gap-1">
                  —————————— <span className="text-[14px] font-medium text-gray-400 ">Купить</span>
              </span>
              </div>
            </div>
          </Link>
        
      </div>
    </div>
  );
}
