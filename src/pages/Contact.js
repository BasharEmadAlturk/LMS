import React, { useState } from 'react';
import Button from '../components/Button';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Thank you ${formData.name}! Your message has been sent.`);
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <section style={{
      padding: '80px 20px', 
      maxWidth: '600px', 
      margin: '0 auto',
      backgroundImage: 'url(https://source.unsplash.com/600x400/?contact,office)',
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      borderRadius: '10px',
      color: '#fff'
    }}>
      <h1 style={{ textAlign: 'center', marginBottom: '40px' }}>Contact Us</h1>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px', backgroundColor: 'rgba(0,0,0,0.6)', padding: '20px', borderRadius: '10px' }}>
        <input 
          type="text" 
          name="name" 
          placeholder="Your Name" 
          value={formData.name} 
          onChange={handleChange} 
          required
          style={{ padding: '10px', borderRadius: '5px', border: 'none' }}
        />
        <input 
          type="email" 
          name="email" 
          placeholder="Your Email" 
          value={formData.email} 
          onChange={handleChange} 
          required
          style={{ padding: '10px', borderRadius: '5px', border: 'none' }}
        />
        <textarea 
          name="message" 
          placeholder="Your Message" 
          value={formData.message} 
          onChange={handleChange} 
          required
          rows="5"
          style={{ padding: '10px', borderRadius: '5px', border: 'none' }}
        />
        <Button text="Send Message" type="submit" />
      </form>

      <div style={{ marginTop: '40px', textAlign: 'center' }}>
        <p>Email: info@example.com</p>
        <p>Phone: +123 456 7890</p>
        <p>Address: 123 Tech Street, City, Country</p>
      </div>
    </section>
  );
};

export default Contact;
