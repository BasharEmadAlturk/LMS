import React from 'react';
import Button from '../components/Button';

const coursesData = [
  {
    id: 1,
    title: 'Full Stack Web Development',
    description: 'Learn HTML, CSS, JavaScript, React, Node.js, and databases to become a full-stack developer.',
    image: 'https://images.unsplash.com/photo-1559526324-593bc073d938?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400'
  },
  {
    id: 2,
    title: 'Data Science & Machine Learning',
    description: 'Master Python, Pandas, NumPy, and scikit-learn to analyze data and build ML models.',
    image: 'https://images.unsplash.com/photo-1559526324-593bc073d938?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400'
  },
  {
    id: 3,
    title: 'UI/UX Design',
    description: 'Learn design principles, Figma, and prototyping to create beautiful and user-friendly interfaces.',
    image: 'https://images.unsplash.com/photo-1559526324-593bc073d938?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400'
  },
  {
    id: 4,
    title: 'Cybersecurity Fundamentals',
    description: 'Understand network security, penetration testing, and ethical hacking basics.',
    image: 'https://images.unsplash.com/photo-1559526324-593bc073d938?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400'
  },
  {
    id: 5,
    title: 'Digital Marketing',
    description: 'Learn SEO, social media marketing, Google Ads, and content marketing strategies.',
    image: 'https://images.unsplash.com/photo-1559526324-593bc073d938?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400'
  },
  {
    id: 6,
    title: 'Mobile App Development',
    description: 'Build Android and iOS apps using React Native, Flutter, or Swift.',
    image: 'https://images.unsplash.com/photo-1559526324-593bc073d938?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400'
  },
  {
    id: 7,
    title: 'Cloud Computing & DevOps',
    description: 'Learn AWS, Docker, Kubernetes, CI/CD, and cloud infrastructure management.',
    image: 'https://images.unsplash.com/photo-1559526324-593bc073d938?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400'
  },
  {
    id: 8,
    title: 'Artificial Intelligence',
    description: 'Dive into AI concepts, neural networks, and deep learning with practical projects.',
    image: 'https://images.unsplash.com/photo-1559526324-593bc073d938?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400'
  }
];

const Courses = () => {
  return (
    <section className="courses" style={{ padding: '50px 20px', backgroundColor: '#f5f5f5' }}>
      <h1 style={{ textAlign: 'center', marginBottom: '50px' }}>Our Courses</h1>
      <div className="courses-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>
        {coursesData.map(course => (
          <div key={course.id} className="course-card" style={{ border: '1px solid #ddd', borderRadius: '10px', overflow: 'hidden', backgroundColor: '#fff' }}>
            <img src={course.image} alt={course.title} style={{ width: '100%', height: '200px', objectFit: 'cover' }} />
            <div style={{ padding: '20px' }}>
              <h3>{course.title}</h3>
              <p>{course.description}</p>
              <Button text="Enroll Now" onClick={() => alert(`Enrolled in ${course.title}`)} />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Courses;
