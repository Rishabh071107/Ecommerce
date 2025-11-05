import React, { useEffect } from "react";
import "../Css/shopping.css";
import { useCartStore } from "./cartStore";

import laptop1 from "../assets/images/lap1.jpeg";
import laptop2 from "../assets/images/download.jpeg";
import laptop3 from "../assets/images/tuf.jpeg";
import phone1 from "../assets/images/pix.jpeg";
import phone2 from "../assets/images/iph.jpeg";
import phone3 from "../assets/images/red.jpeg";
import watch1 from "../assets/images/wat.jpeg";
import watch2 from "../assets/images/wat2.jpeg";
import watch3 from "../assets/images/wat3.jpeg";
import UserStore from "./Store";
import { useNavigate } from "react-router-dom";

const Shopping = ({ search = "" }) => {
  const { isLoggedIn } = UserStore.getState();
  const navigate = useNavigate();
  useEffect(() => {
  if (!isLoggedIn) {
    navigate("/login");
  }
}, [isLoggedIn]);


  const addToCart = useCartStore((state) => state.addToCart);

  const products = [
    { id: 1, name: "Gaming Laptop", price: "₹55,999", img: laptop1, description: "High-performance gaming laptop with powerful GPU." },
    { id: 2, name: "Ultrabook", price: "₹69,999", img: laptop2, description: "Slim and lightweight laptop ideal for work and travel." },
    { id: 3, name: "Business Laptop", price: "₹45,999", img: laptop3, description: "Durable laptop with long battery life for professionals." },
    { id: 4, name: "Smartphone X", price: "₹29,999", img: phone1, description: "Latest smartphone with dual cameras and AMOLED display." },
    { id: 5, name: "Smartphone Y", price: "₹24,999", img: phone2, description: "Compact smartphone with fast charging support." },
    { id: 6, name: "Smartphone Z", price: "₹19,999", img: phone3, description: "Affordable smartphone with long-lasting battery." },
    { id: 7, name: "Fitness Watch", price: "₹4,999", img: watch1, description: "Track your workouts and heart rate easily." },
    { id: 8, name: "Classic Smartwatch", price: "₹7,499", img: watch2, description: "Stylish smartwatch with notifications and music control." },
    { id: 9, name: "Sport Smartwatch", price: "₹5,999", img: watch3, description: "Water-resistant smartwatch ideal for sports activities." },
  ];

  const filtprod = products.filter(
    (product) =>
      product.name.toLowerCase().includes(search.toLowerCase()) ||
      product.price.toLowerCase().includes(search.toLowerCase()) ||
      product.description.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="shop-container">
      <h1 className="shop-title">Featured Products</h1>
      <div className="product-grid">
        {filtprod.map(({ id, name, price, img, description }) => (
          <div className="product-card" key={id}>
            <div className="product-image">
              <img src={img} alt={name} />
            </div>
            <div className="product-body">
              <h2 className="product-name">{name}</h2>
              <p className="product-description">{description}</p>
              <div className="product-footer">
                <span className="product-price">{price}</span>
                <button
                  className="btn-add-cart"
                  onClick={() => {
                    addToCart({ id, name, price, img, description });
                    alert(`${name} has been added to your cart!`);
                  }}
                >
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Shopping;

