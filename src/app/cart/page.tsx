"use client";
import { useState } from "react";
import Header from "@/widgets/header";
import CardForCart from "@/components/cardForCart";
import Button from "@/shared/ui/button";
import Footer from "@/widgets/footer";
export default function Cart() {
  const products = [
    {
      id: 1,
      name: "Samba og black",
      imageUrl: "/itemsPic/Samba_OG_Shoes_Black_B75807_04_standard.jpg",
      price: 9900,
      colorItem: "Черный",
    },
    {
      id: 2,
      name: "Samba og black",
      imageUrl: "/itemsPic/Samba_OG_Shoes_Black_B75807_04_standard.jpg",
      price: 9900,
      colorItem: "Черный",
    },
    {
      id: 3,
      name: "Samba og black",
      imageUrl: "/itemsPic/Samba_OG_Shoes_Black_B75807_04_standard.jpg",
      price: 12999,
      colorItem: "Черный",
    },
    {
      id: 4,
      name: "Samba og black",
      imageUrl: "/itemsPic/Samba_OG_Shoes_Black_B75807_04_standard.jpg",
      price: 8999,
      colorItem: "Черный",
    },
    {
      id: 5,
      name: "Samba og black",
      imageUrl: "/itemsPic/Samba_OG_Shoes_Black_B75807_04_standard.jpg",
      price: 11999,
      colorItem: "Черный",
    },
  ];
  const [selectedProducts, setSelectedProducts] = useState<number[]>([]);
  const toggleProduct = (id: number) => {
    if (selectedProducts.includes(id)) {
      setSelectedProducts(
        selectedProducts.filter((productId) => productId !== id),
      );
    } else {
      setSelectedProducts([...selectedProducts, id]);
    }
  };
  return (
    <main className="">
      <div className="" style={{ padding: "0px 100px" }}>
        <Header />
        <div
          className="flex flex-row gap-[50px]"
          style={{ padding: "25px 50px" }}
        >
          <div className="flex flex-col flex-1 min-w-0">
            {/* корзина + число товаров */}
            <div className="">
              <h1 className="text-[40px] font-semibold">
                Корзина
                <span className="text-[25px] text-gray-500">
                  {" "}
                  {selectedProducts.length} товаров
                </span>
              </h1>
            </div>
            {/* фильтрация корзины, выбор всего или удаление ну пон */}

            {/* блок самой корзины с бд че ли ее подтягивать */}
            {/* тут короче блок с карточками товаров */}
            <div className="flex flex-col gap-[25px]">
              <div className="flex flex-row gap-[30px]">
                <Button
                  text="Удалить товары"
                  color="black"
                  padSmall={true}
                  onClick={() => setSelectedProducts([])}
                />
              </div>
              <div className=" flex flex-col gap-[20px]">
                {products.map((product) => (
                  <CardForCart
                    checked={selectedProducts.includes(product.id)}
                    onCheckedChange={() => toggleProduct(product.id)}
                    key={product.id}
                    text={product.name}
                    imageUrl={product.imageUrl}
                    price={product.price}
                    colorItem={product.colorItem}
                  />
                ))}
              </div>
            </div>
          </div>
          {/* блок итоговой цены*/}
          <div
            className="sticky ring-1 w-[400px] flex flex-col self-start rounded-xs shrink-0"
            style={{ padding: "25px 25px" }}
          >
            <div className="flex flex-col gap-[20px]">
              <h1 className="text-[21px]">Сумма заказа</h1>
              <div className="flex flex-col gap-[10px]">
                <div className="flex flex-row justify-between">
                  <p className="text-[21px]">
                    {selectedProducts.length} товаров{" "}
                  </p>
                  <p className="text-[21px]">
                    {selectedProducts.reduce((total, id) => {
                      const product = products.find((p) => p.id === id);
                      return total + (product ? product.price : 0);
                    }, 0)}{" "}
                    ₽
                  </p>
                </div>
                <div className="flex flex-row justify-between">
                  <p className="text-[21px] ">К оплате:</p>
                  <p className="text-[21px] ">
                    {selectedProducts.reduce((total, id) => {
                      const product = products.find((p) => p.id === id);
                      return total + (product ? product.price : 0);
                    }, 0)}{" "}
                    ₽
                  </p>
                </div>

                <Button text="Оформить заказ" color="black" padMedium={true} />
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </main>
  );
}
