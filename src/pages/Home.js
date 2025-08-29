import React from 'react';
import Card from '../components/Card';
import Button from '../components/Button';

const courses = [
  {
    id: 1,
    title: "Introduction to Programming",
    description: "Learn the basics of programming using Python. Perfect for beginners!",
    image: "https://picsum.photos/300/180?random=1"
  },
  {
    id: 2,
    title: "Web Development Bootcamp",
    description: "Master HTML, CSS, JavaScript, and React to build modern web apps.",
    image: "https://picsum.photos/300/180?random=2"
  },
  {
    id: 3,
    title: "Data Science Fundamentals",
    description: "Get started with data analysis, visualization, and machine learning concepts.",
    image: "https://picsum.photos/300/180?random=3"
  },
  {
    id: 4,
    title: "Digital Marketing Basics",
    description: "Learn SEO, social media marketing, and content strategy to grow your business.",
    image: "https://picsum.photos/300/180?random=4"
  },
  {
    id: 5,
    title: "UI/UX Design",
    description: "Design user-friendly interfaces and create engaging digital experiences.",
    image: "https://picsum.photos/300/180?random=5"
  }
];

const features = [
  "Interactive lessons with real-life projects",
  "Expert instructors from industry",
  "Flexible learning schedule",
  "Certificates upon completion"
];

const testimonials = [
  {
    id: 1,
    name: "Sarah Johnson",
    comment: "This platform helped me switch careers into web development. Highly recommend!"
  },
  {
    id: 2,
    name: "Ali Ahmad",
    comment: "The courses are easy to follow and very practical. I learned so much in a short time!"
  }
];

const Home = () => {
  return (
    <section
      className="home"
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        textAlign: 'center',
        padding: '2rem'
      }}
    >
      {/* Hero Section */}
      <div className="hero" style={{ marginBottom: '3rem' }}>
        <h1>Welcome to My LMS</h1>
        <p>Your journey to learning new skills starts here!</p>
        <Button text="Explore Courses" onClick={() => window.location.href='/courses'} />
      </div>

      {/* Courses Section */}
      <div className="courses-section" style={{ width: '100%', maxWidth: '1000px', marginBottom: '4rem' }}>
        <h2>Our Popular Courses</h2>
        <div
          className="courses-grid"
          style={{
            display: 'flex',
            justifyContent: 'center',
            flexWrap: 'wrap',
            gap: '2rem'
          }}
        >
          {courses.map(course => (
            <Card
              key={course.id}
              title={course.title}
              description={course.description}
              image={course.image}
            />
          ))}
        </div>
      </div>

      {/* About Us Section */}
      <div className="about-us" style={{ maxWidth: '800px', margin: '4rem auto', textAlign: 'center' }}>
        <h2>About Us</h2>
        <p>
          Our Learning Management System is designed to help students and professionals gain new skills easily and effectively.
          We provide a wide range of courses, hands-on projects, and expert guidance to help you succeed in your career.
        </p>
      </div>

      {/* Features Section */}
      <div className="features" style={{ maxWidth: '800px', margin: '4rem auto', textAlign: 'center' }}>
        <h2>Why Choose Us</h2>
        <ul style={{ listStyle: 'none', padding: 0 }}>
          {features.map((feature, index) => (
            <li key={index} style={{ marginBottom: '1rem' }}>✔ {feature}</li>
          ))}
        </ul>
      </div>

      {/* Testimonials Section */}
      <div className="testimonials" style={{ maxWidth: '800px', margin: '4rem auto', textAlign: 'center' }}>
        <h2>What Our Students Say</h2>
        {testimonials.map(testimonial => (
          <div key={testimonial.id} style={{ marginBottom: '2rem', fontStyle: 'italic' }}>
            <p>"{testimonial.comment}"</p>
            <strong>- {testimonial.name}</strong>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Home;
