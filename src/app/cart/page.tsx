'use client'
import { useState } from "react";
import Header from "@/widgets/header";
import Checkbox from "@/shared/ui/checkbox";
import Button from "@/shared/ui/button";
export default function Cart() {
  
 const [countOfProducts, setCountOfProducts] = useState(0);
  return (
    <main className="" style={{ padding: "0px 100px" }}>
      <Header />
      <div className="flex flex-row justify-between" style={{ padding: "50px 100px" }}>
        <div className="flex flex-col">
          {/* корзина + число товаров */}
          <div className="">
            <h1 className="text-[40px] font-semibold">
              Корзина 
              <span className="text-[25px] text-gray-500"> {countOfProducts} товаров</span>
              </h1>
          </div>
          {/* фильтрация корзины, выбор всего или удаление ну пон */}
          <div className="flex flex-row gap-[30px]">
            <button type="button" onClick={() => setCountOfProducts(countOfProducts+1)} className="rounded-xl bg-red-500 cursor-pointer active:bg-red-400" style={{padding: '5px'}}>Добавить товар в корзину</button>
            <Button text="Добавить товар" onClick={() => setCountOfProducts(countOfProducts+1)}/>
            <Button text="Удалить товары" onClick={() => setCountOfProducts(countOfProducts - countOfProducts)}/>

          </div>
          {/* блок самой корзины с бд че ли ее подтягивать */}
          <div className="">товары в корзине</div>
        </div>
        {/* блок итоговой цены*/}
        <div className="sticky ring-1 w-[300px] h-[500px] flex flex-col rounded-xs">
          
        </div> 
      </div>
    </main>
  );
}
{/* <div className="flex flex-col" style={{ padding: "50px 100px" }}>
        
          <div className="">
            <h1 className="text-[40px] font-semibold ">Корзина <span className="text-[25px] text-red-500">товаров</span></h1>
          </div>
          <div className="">
            Навигация(фильтры и тд)
          </div>
        
        <div className="">

        </div>
        <div className="flex">

        </div>
      </div> */}