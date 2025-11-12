import React from 'react';

const products = [
  { image: "/images/tshirt.jpg", price: "$10.30", desc: "T-shirts with multiple colors, for men" },
  { image: "/images/jeans-shorts.jpg", price: "$10.30", desc: "Jeans shorts for men blue color" },
  { image: "/images/winter-coat.jpg", price: "$12.50", desc: "Brown winter coat medium size" },
  { image: "/images/jeans-bag.jpg", price: "$34.00", desc: "Jeans bag for travel for men" },
  { image: "/images/leather-wallet.jpg", price: "$9.00", desc: "Leather wallet" },
  { image: "/images/canon-camera.jpg", price: "$9.99", desc: "Canon camera black, 100x zoom" },
  { image: "/images/headset.jpg", price: "$8.99", desc: "Headset for gaming with mic" },
  { image: "/images/smartwatch-silver.jpg", price: "$10.30", desc: "Smartwatch silver color modern" },
  { image: "/images/blue-wallet.jpg", price: "$10.30", desc: "Blue wallet for men leather material" },
  { image: "/images/jeans-bag-travel.jpg", price: "$80.95", desc: "Jeans bag for travel for men" }
];

const ProductCard = ({ image, price, desc }) => (
  <div className="product-card">
    <img src={image} alt={desc} />
    <p className="price">{price}</p>
    <p className="desc">{desc}</p>
  </div>
);

const RecommendedItems = () => {
  return (
    <section className="recommended-section">
      <h2>Recommended items</h2>
      <div className="recommended-grid">
        {products.map((product, index) => (
          <ProductCard key={index} {...product} />
        ))}
      </div>
    </section>
  );
};

export default RecommendedItems;