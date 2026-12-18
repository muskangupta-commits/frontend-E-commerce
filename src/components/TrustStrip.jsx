import React from 'react';
import { Truck, ShieldCheck, RotateCcw, Headphones } from 'lucide-react';

const BENEFITS = [
  {
    icon: Truck,
    title: 'Free Delivery Over ₹500',
    description: 'Fast dispatch across India',
  },
  {
    icon: ShieldCheck,
    title: 'Secure Checkout',
    description: 'Card payments & Cash on Delivery',
  },
  {
    icon: RotateCcw,
    title: '7-Day Returns',
    description: 'Simple returns and replacements',
  },
  {
    icon: Headphones,
    title: 'Customer Support',
    description: 'Help with orders via phone & email',
  },
];

const TrustStrip = () => {
  return (
    <section className="trust-strip-container" aria-label="Service Benefits">
      <div className="trust-strip-grid">
        {BENEFITS.map((item, idx) => {
          const Icon = item.icon;
          return (
            <div key={idx} className="trust-benefit-card">
              <div className="trust-icon-box">
                <Icon size={22} color="var(--color-primary)" />
              </div>
              <div className="trust-text-box">
                <h4 className="trust-title">{item.title}</h4>
                <p className="trust-desc">{item.description}</p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default TrustStrip;
