import React from 'react';
import background from '../assets/background.png'; // تأكد من مسار الصورة حسب مكان الملف

const About = () => {
  const teamMembers = [
    { name: 'Alice Johnson', role: 'CEO', image: background },
    { name: 'Bob Smith', role: 'Lead Developer', image: background },
    { name: 'Clara Lee', role: 'Designer', image: background },
    { name: 'David Brown', role: 'Marketing', image: background }
  ];

  return (
    <section style={{ 
      padding: '80px 20px', 
      maxWidth: '1200px', 
      margin: '0 auto',
      backgroundImage: `url(${background})`,
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      color: 'yellow' // كل النصوص بالصفحة باللون الأصفر
    }}>
      <h1 style={{ textAlign: 'center', marginBottom: '40px' }}>About Our Company</h1>
      <p style={{ fontSize: '18px', lineHeight: '1.8', marginBottom: '40px' }}>
        Welcome to our company! We are passionate about delivering high-quality solutions and services that make a difference. 
        Our team is composed of dedicated professionals who strive for excellence in every project. 
        We believe in innovation, collaboration, and always putting our clients first.
      </p>

      <h2 style={{ textAlign: 'center', marginBottom: '30px' }}>Meet Our Team</h2>
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '20px' }}>
        {teamMembers.map((member, index) => (
          <div
            key={index}
            style={{
              width: '220px',
              border: '1px solid #ddd',
              borderRadius: '10px',
              padding: '20px',
              textAlign: 'center',
              boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
              backgroundColor: 'rgba(0,0,0,0.6)' // غيرت الخلفية للفاتحة شوية عشان النص الأصفر يبان
            }}
          >
            <img
              src={member.image}
              alt={member.name}
              style={{ width: '120px', height: '120px', borderRadius: '50%', objectFit: 'cover', marginBottom: '15px' }}
            />
            <h3 style={{ margin: '10px 0 5px 0', color: 'yellow' }}>{member.name}</h3>
            <p style={{ color: 'yellow', margin: 0 }}>{member.role}</p>
          </div>
        ))}
      </div>

      <h2 style={{ textAlign: 'center', marginTop: '60px', marginBottom: '30px' }}>Our Mission</h2>
      <p style={{ fontSize: '18px', lineHeight: '1.8' }}>
        Our mission is to provide innovative and sustainable solutions that help our clients grow and succeed. 
        We are committed to continuous improvement, embracing new technologies, and maintaining the highest standards of quality in everything we do. 
        Together, we make ideas happen.
      </p>

      <h2 style={{ textAlign: 'center', marginTop: '60px', marginBottom: '30px' }}>Our Values</h2>
      <ul style={{ fontSize: '18px', lineHeight: '1.8', listStyleType: 'square', maxWidth: '600px', margin: '0 auto' }}>
        <li>Integrity and Transparency</li>
        <li>Innovation and Creativity</li>
        <li>Customer Satisfaction</li>
        <li>Teamwork and Collaboration</li>
        <li>Continuous Learning and Improvement</li>
      </ul>
    </section>
  );
};

export default About;
