import React from 'react'
import './home.css'
import img1 from './images/lap1.jpeg'
import img2 from './images/lp2.jpeg'
import bann1 from './images/banner1.jpeg'

function Home() {
  const products = [
    { id: 1, name: 'Laptop', price: 999, image1: img1,image2:img2 },
    { id: 2, name: 'Smartphone', price: 699, image1: 'https://via.placeholder.com/150',image2: 'https://via.placeholder.com/150' },
    { id: 3, name: 'Tablet', price: 499, image1: 'https://via.placeholder.com/150' ,image2: 'https://via.placeholder.com/150' },
  ];
2
  return (
    <>
      <img  className='banner' src={bann1} alt="Banner" />
      <ul>
        {products.map((product, index) => {
          return (
            <li key={index}>
              <div className="deals-section">
                <h2>Deals you might like</h2>
                <div className="deals-grid">
                  <div className="deal-card">
                    <img src={product.image1}  alt={product.name} /><img src={product.image2}  alt={product.name} />
                    <p className="discount">70% off</p>
                    <h4>Great Indian Festival</h4>
                    <p className="product-name">{product.name}</p>
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </>
  );
}

export default Home;
