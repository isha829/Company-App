import { useParams } from "react-router-dom";
import driveImg from "../assets/drives.png";
import motorImg from "../assets/motor.png";
import pcbImg from "../assets/pcbs.png";
import "./Subcategory.css";

function Subcategory() {

  const { name } = useParams();

  // 🔥 ALL PRODUCTS
  const products = [
    {
      category: "Fanuc Drives",
      title: "Fanuc Drive A06B",
      price: "Rs 45,000",
      desc: "High quality industrial drive",
      img: driveImg
    },
    {
      category: "Fanuc Motors",
      title: "Fanuc Motor αi Series",
      price: "Rs 60,000",
      desc: "Durable motor",
      img: motorImg
    },
    {
      category: "Fanuc PCBs",
      title: "Fanuc PCB Board",
      price: "Rs 25,000",
      desc: "Reliable PCB",
      img: pcbImg
    }
  ];

  // 🔥 FILTER BASED ON CATEGORY
  const filteredProducts = products.filter(
    (item) => item.category === name
  );

  return (
    <div className="sub-page">

      {/* <h1>{name}</h1> */}
<div className="product-wrapper">

  {filteredProducts.map((item, i) => (
    <div key={i} className="product-card">

      <img src={item.img} alt="" />

      <h3>{item.title}</h3>

      <p className="desc">{item.desc}</p>

      <div className="bottom">
        <span className="price">{item.price}</span>

        <a
          href="https://wa.me/923XXXXXXXXX"
          target="_blank"
          rel="noreferrer"
          className="whatsapp-btn"
        >
          WhatsApp Order
        </a>
      </div>

    </div>
  ))}

</div>
    </div>
  );
}

export default Subcategory;