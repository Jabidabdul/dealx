import { motion } from 'framer-motion';

interface Testimonial {
  id: number;
  name: string;
  role: string;
  avatar: string;
  content: string;
  rating: number;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: 'Sarah Mitchell',
    role: 'Business Executive',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80',
    content: 'Exceptional service! The Tesla Model S was in pristine condition. The booking process was seamless, and the team was incredibly professional. Will definitely use DriveX again.',
    rating: 5,
  },
  {
    id: 2,
    name: 'James Rodriguez',
    role: 'Travel Blogger',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
    content: 'Best car rental experience I have ever had. The Porsche 911 made my road trip unforgettable. Great prices for luxury vehicles and amazing customer support.',
    rating: 5,
  },
  {
    id: 3,
    name: 'Emily Chen',
    role: 'Marketing Director',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=150&q=80',
    content: 'I rent from DriveX every time I travel for work. Their premium fleet and flexible pickup options make business travel so much easier. Highly recommended!',
    rating: 5,
  },
];

const StarRating: React.FC<{ rating: number }> = ({ rating }) => {
  return (
    <div style={{ display: 'flex', gap: '4px' }}>
      {[...Array(5)].map((_, i) => (
        <svg
          key={i}
          style={{ width: '20px', height: '20px', color: i < rating ? '#facc15' : 'rgba(255,255,255,0.2)' }}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
};

interface TestimonialCardProps {
  testimonial: Testimonial;
  index: number;
}

const TestimonialCard: React.FC<TestimonialCardProps> = ({ testimonial, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      style={{
        position: 'relative',
        padding: '32px',
        borderRadius: '24px',
        background: 'linear-gradient(180deg, rgba(255,255,255,0.08) 0%, transparent 100%)',
        border: '1px solid rgba(255,255,255,0.1)',
        transition: 'all 0.5s'
      }}
    >
      {/* Quote Icon */}
      <div style={{ position: 'absolute', top: '24px', right: '24px', opacity: 0.1 }}>
        <svg style={{ width: '48px', height: '48px', color: 'white' }} fill="currentColor" viewBox="0 0 24 24">
          <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
        </svg>
      </div>

      {/* Rating */}
      <div style={{ marginBottom: '16px' }}>
        <StarRating rating={testimonial.rating} />
      </div>

      {/* Content */}
      <p style={{
        color: 'rgba(255,255,255,0.8)',
        fontSize: '18px',
        lineHeight: 1.7,
        marginBottom: '24px'
      }}>
        "{testimonial.content}"
      </p>

      {/* Author */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
        <img
          src={testimonial.avatar}
          alt={testimonial.name}
          style={{
            width: '48px',
            height: '48px',
            borderRadius: '50%',
            objectFit: 'cover',
            border: '2px solid rgba(255,255,255,0.1)'
          }}
        />
        <div>
          <h4 style={{ color: 'white', fontWeight: '600' }}>{testimonial.name}</h4>
          <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '14px' }}>{testimonial.role}</p>
        </div>
      </div>
    </motion.div>
  );
};

const Testimonials: React.FC = () => {
  return (
    <section id="testimonials" style={{
      position: 'relative',
      padding: '96px 0',
      overflow: 'hidden'
    }}>
      {/* Background */}
      <div style={{
        position: 'absolute',
        inset: 0,
        background: 'linear-gradient(180deg, #000000 0%, #0a0a0a 50%, #000000 100%)'
      }} />

      <div style={{
        position: 'relative',
        maxWidth: '1280px',
        margin: '0 auto',
        padding: '0 24px'
      }}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', marginBottom: '64px' }}
        >
          <motion.span
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="glass"
            style={{
              display: 'inline-block',
              padding: '8px 16px',
              borderRadius: '9999px',
              fontSize: '14px',
              color: 'rgba(255,255,255,0.7)',
              marginBottom: '24px'
            }}
          >
            Customer Reviews
          </motion.span>
          <h2 style={{
            fontSize: 'clamp(1.875rem, 5vw, 3rem)',
            fontWeight: 'bold',
            color: 'white',
            marginBottom: '24px'
          }}>
            What Our{' '}
            <span style={{
              background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text'
            }}>
              Clients
            </span>{' '}
            Say
          </h2>
          <p style={{
            color: 'rgba(255,255,255,0.6)',
            maxWidth: '672px',
            margin: '0 auto',
            fontSize: '18px'
          }}>
            Join thousands of satisfied customers who trust DriveX for their premium car rental needs.
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(1, 1fr)',
          gap: '24px'
        }} className="md:grid-cols-3 lg:gap-8">
          {testimonials.map((testimonial, index) => (
            <TestimonialCard key={testimonial.id} testimonial={testimonial} index={index} />
          ))}
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="glass md:grid-cols-4"
          style={{
            marginTop: '64px',
            display: 'grid',
            gridTemplateColumns: 'repeat(2, 1fr)',
            gap: '32px',
            padding: '32px',
            borderRadius: '24px'
          }}
        >
          {[
            { value: '4.9', label: 'Average Rating' },
            { value: '10K+', label: 'Happy Customers' },
            { value: '500+', label: 'Premium Cars' },
            { value: '50+', label: 'Cities Covered' },
          ].map((stat, index) => (
            <div key={index} style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 'clamp(1.5rem, 4vw, 2.25rem)', fontWeight: 'bold', color: 'white', marginBottom: '8px' }}>{stat.value}</div>
              <div style={{ color: 'rgba(255,255,255,0.5)', fontSize: '14px' }}>{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;
