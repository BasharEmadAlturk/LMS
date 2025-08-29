import React from 'react';
import Card from '../components/Card';

const Services = () => {
  const servicesList = [
    {
      title: 'Web Development',
      description: 'We build responsive, fast, and modern websites tailored to your business needs, using the latest technologies and best practices.',
      img: 'https://source.unsplash.com/300x200/?web,development'
    },
    {
      title: 'Mobile App Development',
      description: 'Our team creates intuitive and engaging mobile apps for both iOS and Android platforms, helping you reach your customers on the go.',
      img: 'https://source.unsplash.com/300x200/?mobile,app'
    },
    {
      title: 'UI/UX Design',
      description: 'We design user-friendly interfaces and seamless experiences to ensure your users love interacting with your product.',
      img: 'https://source.unsplash.com/300x200/?ui,ux,design'
    },
    {
      title: 'Digital Marketing',
      description: 'Our digital marketing strategies increase your brand visibility, drive traffic, and boost conversions across multiple channels.',
      img: 'https://source.unsplash.com/300x200/?digital,marketing'
    },
    {
      title: 'SEO Optimization',
      description: 'We improve your website’s search engine ranking with on-page and off-page SEO techniques, helping you attract more organic traffic.',
      img: 'https://source.unsplash.com/300x200/?seo,optimization'
    },
    {
      title: 'Cloud Solutions',
      description: 'We provide scalable and secure cloud solutions, helping your business operate efficiently and adapt quickly to changing demands.',
      img: 'https://source.unsplash.com/300x200/?cloud,technology'
    }
  ];

  return (
    <section style={{ padding: '80px 20px', maxWidth: '1200px', margin: '0 auto' }}>
      <h1 style={{ textAlign: 'center', marginBottom: '40px' }}>Our Services</h1>
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '20px' }}>
        {servicesList.map((service, index) => (
          <Card 
            key={index} 
            title={service.title} 
            description={service.description} 
            img={service.img} 
          />
        ))}
      </div>
    </section>
  );
};

export default Services;
