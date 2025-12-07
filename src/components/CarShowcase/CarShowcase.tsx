import { motion } from 'framer-motion';
import CTAButton from '../CTAButton';

interface Car {
  id: number;
  name: string;
  category: string;
  price: number;
  image: string;
  features: string[];
}

const cars: Car[] = [
  {
    id: 1,
    name: 'Tesla Model S',
    category: 'Electric Luxury',
    price: 149,
    image: 'https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&w=800&q=80',
    features: ['Autopilot', 'Long Range', 'Premium Sound'],
  },
  {
    id: 2,
    name: 'BMW M4 Competition',
    category: 'Sports Coupe',
    price: 199,
    image: 'https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=800&q=80',
    features: ['503 HP', 'M Sport Exhaust', 'Carbon Roof'],
  },
  {
    id: 3,
    name: 'Mercedes AMG GT',
    category: 'Performance',
    price: 249,
    image: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=800&q=80',
    features: ['V8 Biturbo', 'AMG Dynamics', 'Track Ready'],
  },
  {
    id: 4,
    name: 'Porsche 911 Carrera',
    category: 'Sports Car',
    price: 299,
    image: 'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&w=800&q=80',
    features: ['Twin-Turbo', 'Sport Chrono', 'PASM'],
  },
  {
    id: 5,
    name: 'Range Rover Sport',
    category: 'Luxury SUV',
    price: 179,
    image: 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=800&q=80',
    features: ['Air Suspension', 'Terrain Response', 'Meridian Audio'],
  },
  {
    id: 6,
    name: 'Audi RS e-tron GT',
    category: 'Electric Performance',
    price: 229,
    image: 'https://images.unsplash.com/photo-1614200179396-2bdb77ebf81b?auto=format&fit=crop&w=800&q=80',
    features: ['637 HP', 'Quattro AWD', 'Fast Charging'],
  },
];

interface CarCardProps {
  car: Car;
  index: number;
}

const CarCard: React.FC<CarCardProps> = ({ car, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      style={{
        position: 'relative',
        background: 'linear-gradient(180deg, rgba(255,255,255,0.08) 0%, transparent 100%)',
        borderRadius: '24px',
        overflow: 'hidden',
        border: '1px solid rgba(255,255,255,0.1)',
        transition: 'all 0.5s'
      }}
      className="group hover:border-red-500/30"
    >
      {/* Image Container */}
      <div style={{ position: 'relative', height: '200px', overflow: 'hidden' }}>
        <img
          src={car.image}
          alt={car.name}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transition: 'transform 0.7s'
          }}
          className="group-hover:scale-110"
        />
        <div style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(to top, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.2) 50%, transparent 100%)'
        }} />
        
        {/* Category Badge */}
        <div style={{ position: 'absolute', top: '16px', left: '16px' }}>
          <span style={{
            padding: '6px 12px',
            fontSize: '12px',
            fontWeight: '500',
            background: 'rgba(255,255,255,0.1)',
            backdropFilter: 'blur(10px)',
            borderRadius: '9999px',
            color: 'rgba(255,255,255,0.9)',
            border: '1px solid rgba(255,255,255,0.1)'
          }}>
            {car.category}
          </span>
        </div>
      </div>

      {/* Content */}
      <div style={{ padding: '24px' }}>
        <h3 style={{
          fontSize: '20px',
          fontWeight: 'bold',
          color: 'white',
          marginBottom: '8px',
          transition: 'color 0.3s'
        }} className="group-hover:text-red-400">
          {car.name}
        </h3>

        {/* Features */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '16px' }}>
          {car.features.map((feature, i) => (
            <span
              key={i}
              style={{
                padding: '4px 10px',
                fontSize: '12px',
                color: 'rgba(255,255,255,0.6)',
                background: 'rgba(255,255,255,0.05)',
                borderRadius: '8px'
              }}
            >
              {feature}
            </span>
          ))}
        </div>

        {/* Price & CTA */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          paddingTop: '16px',
          borderTop: '1px solid rgba(255,255,255,0.1)'
        }}>
          <div>
            <span style={{ fontSize: '24px', fontWeight: 'bold', color: 'white' }}>${car.price}</span>
            <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: '14px' }}>/day</span>
          </div>
          <CTAButton 
            text="Rent Now" 
            size="sm" 
            message={`I'm interested in renting the ${car.name} at $${car.price}/day.`}
          />
        </div>
      </div>
    </motion.div>
  );
};

const CarShowcase: React.FC = () => {
  return (
    <section id="cars" style={{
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
            Our Premium Fleet
          </motion.span>
          <h2 style={{
            fontSize: 'clamp(1.875rem, 5vw, 3rem)',
            fontWeight: 'bold',
            color: 'white',
            marginBottom: '24px'
          }}>
            Choose Your Perfect{' '}
            <span style={{
              background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text'
            }}>
              Ride
            </span>
          </h2>
          <p style={{
            color: 'rgba(255,255,255,0.6)',
            maxWidth: '672px',
            margin: '0 auto',
            fontSize: '18px'
          }}>
            From luxury sedans to powerful sports cars, find the perfect vehicle for any occasion.
          </p>
        </motion.div>

        {/* Cars Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(1, 1fr)',
          gap: '24px'
        }} className="sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {cars.map((car, index) => (
            <CarCard key={car.id} car={car} index={index} />
          ))}
        </div>

        {/* View All CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.6 }}
          style={{ textAlign: 'center', marginTop: '48px' }}
        >
          <CTAButton 
            text="View All Cars" 
            variant="outline" 
            size="lg"
            message="I'd like to see your complete fleet of available cars."
          />
        </motion.div>
      </div>
    </section>
  );
};

export default CarShowcase;
