import { motion } from 'framer-motion';
import CTAButton from '../CTAButton';

interface Plan {
  name: string;
  price: number;
  period: string;
  description: string;
  features: string[];
  popular?: boolean;
}

const plans: Plan[] = [
  {
    name: 'Basic',
    price: 49,
    period: 'day',
    description: 'Perfect for short trips and city driving',
    features: [
      'Economy & Compact Cars',
      'Basic Insurance Included',
      '100 km/day Limit',
      'Standard Support',
      'Free Cancellation (24h)',
    ],
  },
  {
    name: 'Standard',
    price: 99,
    period: 'day',
    description: 'Most popular choice for travelers',
    features: [
      'Sedan & SUV Options',
      'Full Insurance Coverage',
      'Unlimited Kilometers',
      'Priority Support',
      'Free Delivery & Pickup',
      'GPS Navigation Included',
    ],
    popular: true,
  },
  {
    name: 'Premium',
    price: 199,
    period: 'day',
    description: 'Ultimate luxury experience',
    features: [
      'Luxury & Sports Cars',
      'Premium Insurance Package',
      'Unlimited Kilometers',
      '24/7 VIP Support',
      'Airport Concierge Service',
      'Child Seat & Accessories',
      'Fuel Card Included',
    ],
  },
];

interface PlanCardProps {
  plan: Plan;
  index: number;
}

const PlanCard: React.FC<PlanCardProps> = ({ plan, index }) => {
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
        background: plan.popular 
          ? 'linear-gradient(180deg, rgba(220,38,38,0.2) 0%, rgba(239,68,68,0.05) 100%)'
          : 'linear-gradient(180deg, rgba(255,255,255,0.05) 0%, transparent 100%)',
        border: plan.popular ? '2px solid rgba(220,38,38,0.5)' : '1px solid rgba(255,255,255,0.1)',
        transform: plan.popular ? 'scale(1.05)' : 'scale(1)',
        zIndex: plan.popular ? 10 : 1,
        transition: 'all 0.5s'
      }}
    >
      {/* Popular Badge */}
      {plan.popular && (
        <div style={{ position: 'absolute', top: '-16px', left: '50%', transform: 'translateX(-50%)' }}>
          <span style={{
            padding: '6px 16px',
            background: 'linear-gradient(135deg, #dc2626 0%, #ef4444 100%)',
            color: 'white',
            fontSize: '14px',
            fontWeight: '600',
            borderRadius: '9999px',
            boxShadow: '0 10px 40px rgba(220,38,38,0.25)'
          }}>
            Most Popular
          </span>
        </div>
      )}

      {/* Plan Name */}
      <div style={{ textAlign: 'center', marginBottom: '24px' }}>
        <h3 style={{ fontSize: '24px', fontWeight: 'bold', color: 'white', marginBottom: '8px' }}>{plan.name}</h3>
        <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '14px' }}>{plan.description}</p>
      </div>

      {/* Price */}
      <div style={{ textAlign: 'center', marginBottom: '32px' }}>
        <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'center', gap: '4px' }}>
          <span style={{ color: 'rgba(255,255,255,0.6)', fontSize: '24px' }}>$</span>
          <span style={{ fontSize: '48px', fontWeight: 'bold', color: 'white' }}>{plan.price}</span>
          <span style={{ color: 'rgba(255,255,255,0.6)' }}>/{plan.period}</span>
        </div>
      </div>

      {/* Features */}
      <ul style={{ listStyle: 'none', padding: 0, margin: 0, marginBottom: '32px' }}>
        {plan.features.map((feature, i) => (
          <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', marginBottom: '16px' }}>
            <div style={{
              width: '20px',
              height: '20px',
              borderRadius: '50%',
              background: plan.popular ? 'rgba(220,38,38,0.2)' : 'rgba(255,255,255,0.1)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginTop: '2px',
              flexShrink: 0
            }}>
              <svg
                style={{ width: '12px', height: '12px', color: plan.popular ? '#f87171' : 'rgba(255,255,255,0.7)' }}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <span style={{ color: 'rgba(255,255,255,0.8)', fontSize: '14px' }}>{feature}</span>
          </li>
        ))}
      </ul>

      {/* CTA */}
      <CTAButton
        text="Get Started"
        variant={plan.popular ? 'primary' : 'outline'}
        fullWidth
        message={`I'm interested in the ${plan.name} plan at $${plan.price}/${plan.period}.`}
      />
    </motion.div>
  );
};

const PricingPlans: React.FC = () => {
  return (
    <section id="pricing" style={{
      position: 'relative',
      padding: '96px 0',
      overflow: 'hidden'
    }}>
      {/* Background */}
      <div style={{
        position: 'absolute',
        inset: 0,
        background: 'linear-gradient(180deg, #0a0a0a 0%, #000000 50%, #0a0a0a 100%)'
      }} />

      {/* Decorative Glow */}
      <motion.div
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '600px',
          height: '600px',
          background: 'rgba(220,38,38,0.1)',
          borderRadius: '50%',
          filter: 'blur(150px)'
        }}
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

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
            Simple Pricing
          </motion.span>
          <h2 style={{
            fontSize: 'clamp(1.875rem, 5vw, 3rem)',
            fontWeight: 'bold',
            color: 'white',
            marginBottom: '24px'
          }}>
            Choose Your{' '}
            <span style={{
              background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text'
            }}>
              Plan
            </span>
          </h2>
          <p style={{
            color: 'rgba(255,255,255,0.6)',
            maxWidth: '672px',
            margin: '0 auto',
            fontSize: '18px'
          }}>
            Flexible pricing options designed to fit your needs. No hidden fees, ever.
          </p>
        </motion.div>

        {/* Pricing Cards */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(1, 1fr)',
          gap: '24px',
          alignItems: 'center'
        }} className="md:grid-cols-3 lg:gap-8">
          {plans.map((plan, index) => (
            <PlanCard key={plan.name} plan={plan} index={index} />
          ))}
        </div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6, duration: 0.6 }}
          style={{ textAlign: 'center', marginTop: '48px' }}
        >
          <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '14px' }}>
            All plans include basic roadside assistance. Need a custom plan?{' '}
            <a
              href="https://wa.me/1234567890?text=I need a custom rental plan."
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: '#f87171', textDecoration: 'underline', transition: 'color 0.3s' }}
            >
              Contact us
            </a>
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default PricingPlans;
