import React from 'react';

const services = [
  { 
    bg: "/images/service-industry-hubs.jpg", 
    icon: "fas fa-search", 
    title: "Source from\nIndustry Hubs" 
  },
  { 
    bg: "/images/service-customize.jpg", 
    icon: "fas fa-edit", 
    title: "Customize Your\nProducts" 
  },
  { 
    bg: "/images/service-shipping.jpg", 
    icon: "fas fa-play", 
    title: "Fast, reliable shipping\nby ocean or air" 
  },
  { 
    bg: "/images/service-monitoring.jpg", 
    icon: "fas fa-shield-alt", 
    title: "Product monitoring\nand inspection" 
  }
];

const suppliers = [
  { flag: "/images/flag-uae.png", country: "Arabic Emirates", link: "shopname.ae" },
  { flag: "/images/flag-australia.png", country: "Australia", link: "shopname.com.au" },
  { flag: "/images/flag-usa.png", country: "United States", link: "shopname.com" },
  { flag: "/images/flag-russia.png", country: "Russia", link: "shopname.ru" },
  { flag: "/images/flag-italy.png", country: "Italy", link: "shopname.it" },
  { flag: "/images/flag-denmark.png", country: "Denmark", link: "shopname.com.dk" },
  { flag: "/images/flag-france.png", country: "France", link: "shopname.com.fr" },
  { flag: "/images/flag-uae2.png", country: "Arabic Emirates", link: "shopname.ae" },
  { flag: "/images/flag-china.png", country: "China", link: "shopname.ae" },
  { flag: "/images/flag-uk.png", country: "Great Britain", link: "shopname.co.uk" }
];

const ServiceCard = ({ bg, icon, title }) => (
  <div className="service-card">
    <img src={bg} alt={title} className="service-bg" />
    <div className="service-icon">
      <i className={icon}></i>
    </div>
    <p className="service-title">{title.split('\n').map((line, i) => <span key={i}>{line}<br /></span>)}</p>
  </div>
);

const SupplierItem = ({ flag, country, link }) => (
  <div className="supplier-item">
    <img src={flag} alt={country} className="flag" />
    <p className="country">{country}</p>
    <p className="link">{link}</p>
  </div>
);

const ExtraServices = () => {
  return (
    <section className="extra-services-section">
      <div className="services-container">
        <h2>Our extra services</h2>
        <div className="services-grid">
          {services.map((service, index) => (
            <ServiceCard key={index} {...service} />
          ))}
        </div>
      </div>

      <div className="suppliers-container">
        <h2>Suppliers by region</h2>
        <div className="suppliers-grid">
          {suppliers.map((supplier, index) => (
            <SupplierItem key={index} {...supplier} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExtraServices;