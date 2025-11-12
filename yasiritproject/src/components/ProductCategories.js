import React from 'react';

const homeProducts = [
  [
    { title: "Soft chairs", image: "/images/soft-chair.jpg", price: "From USD 19" },
    { title: "Sofa & chair", image: "/images/sofa-chair.jpg", price: "From USD 19" },
    { title: "Kitchen dishes", image: "/images/kitchen-dishes.jpg", price: "From USD 19" },
    { title: "Smart watches", image: "/images/smart-watch.jpg", price: "From USD 19" }
  ],
  [
    { title: "Kitchen mixer", image: "/images/kitchen-mixer.jpg", price: "From USD 100" },
    { title: "Blenders", image: "/images/blender.jpg", price: "From USD 39" },
    { title: "Home appliance", image: "/images/home-appliance.jpg", price: "From USD 19" },
    { title: "Coffee maker", image: "/images/coffee-maker.jpg", price: "From USD 10" }
  ]
];

const electronicsProducts = [
  [
    { title: "Smart watches", image: "/images/smart-watch2.jpg", price: "From USD 19" },
    { title: "Cameras", image: "/images/camera.jpg", price: "From USD 89" },
    { title: "Headphones", image: "/images/headphones2.jpg", price: "From USD 10" },
    { title: "Smart watches", image: "/images/smart-watch3.jpg", price: "From USD 90" }
  ],
  [
    { title: "Gaming set", image: "/images/gaming-set.jpg", price: "From USD 35" },
    { title: "Laptops & PC", image: "/images/laptop-pc.jpg", price: "From USD 340" },
    { title: "Smartphones", image: "/images/smartphone.jpg", price: "From USD 19" },
    { title: "Electric kettle", image: "/images/electric-kettle.jpg", price: "From USD 240" }
  ]
];

const ProductItem = ({ title, image, price }) => (
  <div className="product-item">
    <p className="product-title">{title}</p>
    <img src={image} alt={title} />
    <p className="price">{price}</p>
  </div>
);

const CategoryBlock = ({ title, products }) => (
  <div className="category-block">
    <div className="category-header">
      <h3>{title}</h3>
      <button className="source-btn">Source now</button>
    </div>
    {products.map((row, rowIndex) => (
      <div key={rowIndex} className="product-row">
        {row.map((product, productIndex) => (
          <ProductItem key={productIndex} {...product} />
        ))}
      </div>
    ))}
  </div>
);

const ProductCategories = () => {
  return (
    <section className="product-categories">
      <CategoryBlock title="Home and outdoor" products={homeProducts} />
      <CategoryBlock title="Consumer electronics and gadgets" products={electronicsProducts} />
    </section>
  );
};

export default ProductCategories;