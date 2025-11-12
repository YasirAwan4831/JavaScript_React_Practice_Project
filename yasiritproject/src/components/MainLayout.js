import React from 'react';

const dealItems = [
  { image: "/images/smartwatch.jpg", name: "Smart watches", discount: "-25%" },
  { image: "/images/laptop.jpg", name: "Laptops", discount: "-15%" },
  { image: "/images/gopro.jpg", name: "GoPro cameras", discount: "-40%" },
  { image: "/images/headphones.jpg", name: "Headphones", discount: "-25%" },
  { image: "/images/canon.jpg", name: "Canon cameras", discount: "-25%" }
];

const DealCard = ({ image, name, discount }) => (
  <div className="deal-card">
    <img src={image} alt={name} />
    <p>{name}</p>
    <span className="discount">{discount}</span>
  </div>
);

const DealsSection = () => {
  return (
    <section className="deals-section">
      <div className="section-title">
        <h2>Deals and offers</h2>
        <p>Hygiene equipments</p>
      </div>

      <div className="countdown">
        <div className="time-unit">04 <small>Days</small></div>
        <div className="time-unit">13 <small>Hour</small></div>
        <div className="time-unit">34 <small>Min</small></div>
        <div className="time-unit">56 <small>Sec</small></div>
      </div>

      <div className="deal-cards">
        {dealItems.map((item, index) => (
          <DealCard key={index} {...item} />
        ))}
      </div>
    </section>
  );
};

const MainLayout = () => {
  return (
    <div className="main-wrapper">
      <aside className="category-sidebar">
        <ul>
          <li className="active">Automobiles</li>
          <li>Clothes and wear</li>
          <li>Home interiors</li>
          <li>Computer and tech</li>
          <li>Tools, equipments</li>
          <li>Sports and outdoor</li>
          <li>Animal and pets</li>
          <li>Machinery tools</li>
          <li>More category</li>
        </ul>
      </aside>

      <main className="content">
        <section className="hero-section">
          <img src="/images/hero-electronics.jpg" alt="Electronic Items" className="hero-image" />
          <div className="hero-text">
            <h1>Latest trending<br /><strong>Electronic items</strong></h1>
            <button className="learn-btn">Learn more</button>
          </div>

          <div className="user-popup">
            <p>Hi, user<br />let's get started</p>
            <button className="join-now">Join now</button>
            <button className="log-in">Log in</button>
          </div>

          <div className="promo-box orange">
            <p>Get US $10 off<br />with a new<br />supplier</p>
          </div>

          <div className="promo-box teal">
            <p>Send quotes with<br />suppliers<br />preferences</p>
          </div>
        </section>

        <DealsSection />
      </main>
    </div>
  );
};

export default MainLayout;