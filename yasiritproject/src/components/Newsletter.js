import React, { useState } from 'react';

const Newsletter = () => {
  const [email, setEmail] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Newsletter subscription:', email);
    setEmail('');
  };

  return (
    <section className="newsletter-section">
      <div className="newsletter-container">
        <p className="newsletter-title">Subscribe on our newsletter</p>
        <p className="newsletter-desc">
          Get daily news on upcoming offers from many suppliers all over the world
        </p>
        
        <form className="newsletter-form" onSubmit={handleSubmit}>
          <div className="input-group">
            <i className="far fa-envelope"></i>
            <input 
              type="email" 
              placeholder="Email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required 
            />
          </div>
          <button type="submit" className="subscribe-btn">Subscribe</button>
        </form>
      </div>
    </section>
  );
};

export default Newsletter;