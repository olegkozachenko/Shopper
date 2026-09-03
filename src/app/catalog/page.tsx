"use client";

import Header from "@/widgets/header";
import CatalogCard from "@/components/CatalogCard";
import { CategoryDropdown } from "@/widgets/filter";

export default function Catalog() {
  return (
    <div className="">
      <div style={{ padding: "0px 100px" }}>
        <Header />
        <div className="flex" style={{ padding: "30px 75px" }}>
          <div
            className="flex h-full flex-row items-start gap-[100px] pt-8"
            data-catalog-layout
          >
            <aside className="w-[238px] shrink-0">
              
              <CategoryDropdown />
            </aside>

            <div className="flex flex-row gap-[20px] w-full flex-wrap">
              <CatalogCard
                brand={"adidas Originals"}
                id={1}
                imageUrl={
                  "/itemsPic/Samba_OG_Shoes_Black_B75807_04_standard.jpg"
                }
                name={"Samba og black"}
                price={9999}
              />
              <CatalogCard
                brand={"adidas Originals"}
                id={1}
                imageUrl={
                  "/itemsPic/Samba_OG_Shoes_Black_B75807_04_standard.jpg"
                }
                name={"Samba og black"}
                price={9999}
              />
              <CatalogCard
                brand={"adidas Originals"}
                id={1}
                imageUrl={
                  "/itemsPic/Samba_OG_Shoes_Black_B75807_04_standard.jpg"
                }
                name={"Samba og black"}
                price={9999}
              />
              <CatalogCard
                brand={"adidas Originals"}
                id={1}
                imageUrl={
                  "/itemsPic/Samba_OG_Shoes_Black_B75807_04_standard.jpg"
                }
                name={"Samba og black"}
                price={9999}
              />
              <CatalogCard
                brand={"adidas Originals"}
                id={1}
                imageUrl={
                  "/itemsPic/Samba_OG_Shoes_Black_B75807_04_standard.jpg"
                }
                name={"Samba og black"}
                price={9999}
              />
              <CatalogCard
                brand={"adidas Originals"}
                id={1}
                imageUrl={
                  "/itemsPic/Samba_OG_Shoes_Black_B75807_04_standard.jpg"
                }
                name={"Samba og black"}
                price={9999}
              />
              <CatalogCard
                brand={"adidas Originals"}
                id={1}
                imageUrl={
                  "/itemsPic/Samba_OG_Shoes_Black_B75807_04_standard.jpg"
                }
                name={"Samba og black"}
                price={9999}
              />
              <CatalogCard
                brand={"adidas Originals"}
                id={1}
                imageUrl={
                  "/itemsPic/Samba_OG_Shoes_Black_B75807_04_standard.jpg"
                }
                name={"Samba og black"}
                price={9999}
              />
              <CatalogCard
                brand={"adidas Originals"}
                id={1}
                imageUrl={
                  "/itemsPic/Samba_OG_Shoes_Black_B75807_04_standard.jpg"
                }
                name={"Samba og black"}
                price={9999}
              />
              <CatalogCard
                brand={"adidas Originals"}
                id={1}
                imageUrl={
                  "/itemsPic/Samba_OG_Shoes_Black_B75807_04_standard.jpg"
                }
                name={"Samba og black"}
                price={9999}
              />
              <CatalogCard
                brand={"adidas Originals"}
                id={1}
                imageUrl={
                  "/itemsPic/Samba_OG_Shoes_Black_B75807_04_standard.jpg"
                }
                name={"Samba og black"}
                price={9999}
              />
              <CatalogCard
                brand={"adidas Originals"}
                id={1}
                imageUrl={
                  "/itemsPic/Samba_OG_Shoes_Black_B75807_04_standard.jpg"
                }
                name={"Samba og black"}
                price={9999}
              />
              <CatalogCard
                brand={"adidas Originals"}
                id={1}
                imageUrl={
                  "/itemsPic/Samba_OG_Shoes_Black_B75807_04_standard.jpg"
                }
                name={"Samba og black"}
                price={9999}
              />
              <CatalogCard
                brand={"adidas Originals"}
                id={1}
                imageUrl={
                  "/itemsPic/Samba_OG_Shoes_Black_B75807_04_standard.jpg"
                }
                name={"Samba og black"}
                price={9999}
              />
              <CatalogCard
                brand={"adidas Originals"}
                id={1}
                imageUrl={
                  "/itemsPic/Samba_OG_Shoes_Black_B75807_04_standard.jpg"
                }
                name={"Samba og black"}
                price={9999}
              />
              <CatalogCard
                brand={"adidas Originals"}
                id={1}
                imageUrl={
                  "/itemsPic/Samba_OG_Shoes_Black_B75807_04_standard.jpg"
                }
                name={"Samba og black"}
                price={9999}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
