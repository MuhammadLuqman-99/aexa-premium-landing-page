import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Check, ArrowRight, Zap, Building2, Rocket } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface PricingTierProps {
  name: string;
  price: string;
  priceLabel: string;
  description: string;
  features: string[];
  cta: string;
  icon: React.ReactNode;
  isPopular?: boolean;
}

const PricingTier = ({ 
  name, 
  price, 
  priceLabel, 
  description, 
  features, 
  cta, 
  icon, 
  isPopular = false
}: PricingTierProps) => {
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(card,
        { y: 50, opacity: 0, scale: 0.98 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: card,
            start: 'top 85%',
            end: 'top 60%',
            scrub: true,
          }
        }
      );
    }, card);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={cardRef}
      className={`glass-card p-8 flex flex-col h-full will-change-transform relative ${isPopular ? 'border-cyan/40' : ''}`}
    >
      {/* Popular Badge */}
      {isPopular && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-cyan/20 border border-cyan/40 text-xs font-mono text-cyan">
          MOST POPULAR
        </div>
      )}

      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-4">
          <div className={`w-10 h-10 rounded-full flex items-center justify-center ${isPopular ? 'bg-cyan/20' : 'bg-white/5'}`}>
            {icon}
          </div>
          <span className="mono-label text-white/60">{name}</span>
        </div>
        <div className="flex items-baseline gap-2 mb-2">
          <span className="font-display text-4xl font-bold text-white">{price}</span>
          <span className="text-white/50 text-sm">{priceLabel}</span>
        </div>
        <p className="text-white/60 text-sm">{description}</p>
      </div>

      {/* Features */}
      <ul className="space-y-3 mb-8 flex-1">
        {features.map((feature, index) => (
          <li key={index} className="flex items-start gap-3">
            <div className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 ${isPopular ? 'bg-cyan/20' : 'bg-white/10'}`}>
              <Check size={12} className={isPopular ? 'text-cyan' : 'text-white/70'} />
            </div>
            <span className="text-white/70 text-sm">{feature}</span>
          </li>
        ))}
      </ul>

      {/* CTA */}
      <button
        className={`w-full py-3 rounded-full font-medium flex items-center justify-center gap-2 group transition-all duration-300 ${
          isPopular
            ? 'bg-cyan/20 border border-cyan/50 text-white hover:bg-cyan/30 hover:shadow-glow-cyan'
            : 'glass-button text-white hover:bg-white/10'
        }`}
      >
        {cta}
        <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
      </button>
    </div>
  );
};

const PricingSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const title = titleRef.current;
    if (!section || !title) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(title,
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: title,
            start: 'top 80%',
            end: 'top 60%',
            scrub: true,
          }
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  const tiers = [
    {
      name: 'PILOT',
      price: '$15K',
      priceLabel: 'starting',
      description: 'Fixed scope, fixed timeline. Perfect for MVPs and discrete features.',
      features: [
        '2-week discovery sprint',
        'Design + development',
        '1 round of revisions',
        '30-day support',
        'Source code handoff'
      ],
      cta: 'Request a quote',
      icon: <Rocket size={20} className="text-white/70" />,
      isPopular: false
    },
    {
      name: 'PRO',
      price: '$8K',
      priceLabel: '/month',
      description: 'Monthly design + dev partnership. For teams that need velocity.',
      features: [
        'Unlimited design requests',
        'Frontend development',
        'Priority turnaround',
        'Weekly sync calls',
        'Dedicated Slack channel',
        'Cancel anytime'
      ],
      cta: 'Book a call',
      icon: <Zap size={20} className="text-cyan" />,
      isPopular: true
    },
    {
      name: 'ENTERPRISE',
      price: 'Custom',
      priceLabel: 'pricing',
      description: 'Embedded team, SLA, and roadmap. For scale-ups and enterprises.',
      features: [
        'Dedicated team',
        'SLA guarantee',
        'Quarterly roadmap',
        '24/7 support',
        'Security compliance',
        'Custom integrations'
      ],
      cta: 'Contact sales',
      icon: <Building2 size={20} className="text-white/70" />,
      isPopular: false
    }
  ];

  return (
    <section
      ref={sectionRef}
      id="pricing"
      className="relative z-[70] py-[8vh] lg:py-[10vh]"
    >
      {/* Title Block */}
      <div ref={titleRef} className="px-[7vw] mb-[6vh] will-change-transform">
        <h2 className="font-display text-display-2 font-bold text-white mb-4">
          Pricing & Engagement
        </h2>
        <p className="text-body text-white/60 max-w-[46vw]">
          Three ways to work—each designed to reduce risk and ship faster.
        </p>
      </div>

      {/* Pricing Cards */}
      <div className="px-[7vw] grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {tiers.map((tier, index) => (
          <PricingTier key={index} {...tier} />
        ))}
      </div>
    </section>
  );
};

export default PricingSection;
