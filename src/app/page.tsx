import styles from "./page.module.css";
import Header from "@/widgets/header";
import ItemCard from "@/components/ItemCard";
import Link from "next/link";
import CategoryCard from "@/components/CategoryCard";
export default function Home() {
  return (
    <main className="px-100">
      <Header></Header>
      <div className="">
        <div className={styles.infoBlock}></div>
        
         <div className="" > 
          <h1 className="text-[50px] font-semibold ">
            Подобрали для вас
          </h1>
          <div className="flex flex-row gap-[10px] flex justify-between ">
            <ItemCard
              id={1}
              name={"Samba"}
              price={6999}
              imageUrl={"/itemsPic/Samba_OG_Shoes_Black_B75807_04_standard.jpg"}
              linkText="За покупками"
              description="Описание"
            />
            <ItemCard
              id={1}
              name={"Samba"}
              price={6999}
              imageUrl={"/itemsPic/Samba_OG_Shoes_Black_B75807_04_standard.jpg"}
              linkText="За покупками"
              description="Описание"
            />
            <ItemCard
              id={1}
              name={"Samba"}
              price={6999}
              imageUrl={"/itemsPic/Samba_OG_Shoes_Black_B75807_04_standard.jpg"}
              linkText="За покупками"
              description="Описание"
            />
            <ItemCard
              id={1}
              name={"Samba"}
              price={6999}
              imageUrl={"/itemsPic/Samba_OG_Shoes_Black_B75807_04_standard.jpg"}
              linkText="За покупками"
              description="Описание"
            />
          </div>
        </div>
        <div className="">
          <Link href="as">
          <h1 className="text-[50px] font-semibold">Категории</h1>
          </Link>
          <div className="flex flex-row justify-between flex-wrap gap-[30px]">
            <CategoryCard/>
            <CategoryCard/>
            <CategoryCard/>
            <CategoryCard/>
            <CategoryCard/>
            <CategoryCard/>
            <CategoryCard/>
            <CategoryCard/>
            <CategoryCard/>
            <CategoryCard/>
          </div>
        </div>
      </div>
     
    </main>
  );
}
