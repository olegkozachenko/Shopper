
import Header from "@/widgets/header";
export default function Profile() {
  return (
    
    <main className="" style={{ padding: "0 100px"}}>
      <Header/>
      <div className="flex flex-row justify-between">
        <div className="flex flex-col">
          <ul>
            <li>Мои заказы</li>
            <li>Возвраты</li>
            <li>Отзывы</li>
            <li>Промокоды</li>
            <li>Мои данные</li>
            <li>Способы оплаты</li>
            <li></li>
          </ul>
        </div>
        <div className="flex flex-col">
          <h3>Заказы</h3>
        </div>
      </div>
    </main>
    
  );
}