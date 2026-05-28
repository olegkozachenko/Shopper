import styles from "./page.module.css";
import Header from "@/widgets/header";
import ItemCard from "@/components/ItemCard";
import Link from "next/link";
import CategoryCard from "@/components/CategoryCard";
import Banner from "@/components/Banner";
import "../app/globals.css";
import Footer from "@/widgets/footer";
export default function Home() {
  return (
    <main className="" >
      
      <div className="" style={{ padding: "0 100px"}}>
        <Header/>
        <div className={styles.infoBlock}></div>
        <div className="" style={{ padding: "50px 0px"}}>
          <h1
            className="text-[50px] font-semibold "
            style={{ paddingBottom: "25px"}}
          >
            Подобрали для вас
          </h1>
          <div className="flex flex-row gap-[10px] flex justify-between">
            <ItemCard
              id={1}
              name={"Samba og black"}
              price={9999}
              imageUrl={"/itemsPic/Samba_OG_Shoes_Black_B75807_04_standard.jpg"}
              linkText="За покупками"
              description="Описание"
            />
            <ItemCard
              id={1}
              name={"Samba og white"}
              price={8999}
              imageUrl={"/itemsPic/Samba_OG_Shoes_White_B75806_04_standard.jpg"}
              linkText="За покупками"
              description="Описание"
            />
            <ItemCard
              id={1}
              name={"Handball spezial yellow"}
              price={10999}
              imageUrl={
                "/itemsPic/HANDBALL_SPEZIAL_SHOES_Yellow_IH1494_04_standard.jpg"
              }
              linkText="За покупками"
              description="Описание"
            />
            <ItemCard
              id={1}
              name={"Handball spezial blue"}
              price={16999}
              imageUrl={
                "/itemsPic/Handball_Spezial_Shoes_Blue_BD7632_04_standard.jpg"
              }
              linkText="За покупками"
              description="Описание"
            />
          </div>
        </div>
        <div className="py-100">
          <Link href="/category">
            <h1 className="text-[50px] font-semibold">Категории</h1>
          </Link>
          <div className="flex flex-row justify-between flex-wrap gap-[30px]">
            <CategoryCard name="Мужчинам" iconUrl="/otherPics/logoAdidasOriginal.jpg" />
            <CategoryCard name="Кроссовки" iconUrl="/otherPics/logoAdidasOriginal.jpg"  />
            <CategoryCard name="Кеды" iconUrl="/otherPics/logoAdidasOriginal.jpg"  />
            <CategoryCard name="Шлепки" iconUrl="/otherPics/logoAdidasOriginal.jpg" />
            <CategoryCard name="Подкрадули" iconUrl="/otherPics/logoAdidasOriginal.jpg" />
            <CategoryCard name="Женщинам" iconUrl="/otherPics/logoAdidasOriginal.jpg" />
            <CategoryCard name="Кроссовки" iconUrl="/otherPics/logoAdidasOriginal.jpg" />
            <CategoryCard name="Кеды" iconUrl="/otherPics/logoAdidasOriginal.jpg" />
            <CategoryCard name="Туфлятина" iconUrl="/otherPics/logoAdidasOriginal.jpg" />
            <CategoryCard name="Хуйня какая-то" iconUrl="/otherPics/logoAdidasOriginal.jpg" />
          </div>
        </div>
        <div className="flex justify-center" style={{ padding: "100px 0px" }}>
          <Banner
            smallIconUrlF="/otherPics/logoAdidasOriginal.jpg"
            smallIconUrlS="/otherPics/logoAdidasOriginal.jpg"
            smallTextF="Какой-то текст 1"
            smallSpanTextF="Какой-то спан 1"
            smallTextS="Какой-то текст 2"
            smallSpanTextS="Какой-то спан 2"
            largeIconUrl="/otherPics/logoAdidasOriginal.jpg"
            largeText="Большой текст пиздец"
            largeSpan="Большой спан пиздец"
          />
        </div>
        
      </div>
      <Footer/>
    </main>
    
  );
}