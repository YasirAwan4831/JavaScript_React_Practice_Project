import React, { useState } from 'react';

const QuoteSection = () => {
  const [formData, setFormData] = useState({
    item: '',
    details: '',
    quantity: 1,
    unit: 'Pcs'
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section className="quote-section">
      <div className="quote-container">
        <div className="quote-text">
          <h2>An easy way to send<br />requests to all suppliers</h2>
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt.</p>
        </div>

        <div className="quote-form">
          <h3>Send quote to suppliers</h3>
          <form onSubmit={handleSubmit}>
            <input 
              type="text" 
              name="item"
              placeholder="What item you need?" 
              value={formData.item}
              onChange={handleChange}
              required 
            />
            <textarea 
              name="details"
              placeholder="Type more details" 
              rows="3"
              value={formData.details}
              onChange={handleChange}
            ></textarea>
            <div className="quantity-row">
              <label>Quantity</label>
              <input 
                type="number" 
                name="quantity"
                value={formData.quantity} 
                min="1" 
                onChange={handleChange}
              />
              <select name="unit" value={formData.unit} onChange={handleChange}>
                <option>Pcs</option>
                <option>Kgs</option>
                <option>Dozens</option>
              </select>
            </div>
            <button type="submit" className="send-inquiry">Send inquiry</button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default QuoteSection;