import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ShoppingCart, Smartphone, Server, Target, ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface ServiceCardProps {
  label: string;
  title: string;
  subtitle: string;
  description: string;
  features: string[];
  icon: React.ReactNode;
  visualSrc: string;
  isReversed?: boolean;
  zIndex: number;
}

const ServiceCard = ({ 
  label, 
  title, 
  subtitle, 
  description, 
  features, 
  icon, 
  visualSrc, 
  isReversed = false,
  zIndex 
}: ServiceCardProps) => {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const visualRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const headline = headlineRef.current;
    const body = bodyRef.current;
    const visual = visualRef.current;

    if (!section || !headline || !body || !visual) return;

    const ctx = gsap.context(() => {
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=130%',
          pin: true,
          scrub: 0.6,
        }
      });

      // ENTRANCE (0-30%)
      if (isReversed) {
        // Visual from left, text from right
        scrollTl
          .fromTo(visual, 
            { x: '-60vw', rotateY: -40, opacity: 0 }, 
            { x: 0, rotateY: 0, opacity: 1, ease: 'none' }, 
            0
          )
          .fromTo(headline, 
            { x: '55vw', opacity: 0 }, 
            { x: 0, opacity: 1, ease: 'none' }, 
            0
          )
          .fromTo(body, 
            { y: '16vh', opacity: 0 }, 
            { y: 0, opacity: 1, ease: 'none' }, 
            0.08
          );
      } else {
        // Visual from right, text from left
        scrollTl
          .fromTo(visual, 
            { x: '60vw', rotateY: 35, opacity: 0 }, 
            { x: 0, rotateY: 0, opacity: 1, ease: 'none' }, 
            0
          )
          .fromTo(headline, 
            { x: '-55vw', opacity: 0 }, 
            { x: 0, opacity: 1, ease: 'none' }, 
            0
          )
          .fromTo(body, 
            { y: '18vh', opacity: 0 }, 
            { y: 0, opacity: 1, ease: 'none' }, 
            0.06
          );
      }

      // SETTLE (30-70%): Hold positions

      // EXIT (70-100%)
      if (isReversed) {
        scrollTl
          .fromTo(visual, 
            { x: 0, rotateY: 0, opacity: 1 }, 
            { x: '-16vw', rotateY: 18, opacity: 0, ease: 'power2.in' }, 
            0.7
          )
          .fromTo(headline, 
            { x: 0, opacity: 1 }, 
            { x: '12vw', opacity: 0, ease: 'power2.in' }, 
            0.7
          )
          .fromTo(body, 
            { y: 0, opacity: 1 }, 
            { y: '10vh', opacity: 0, ease: 'power2.in' }, 
            0.72
          );
      } else {
        scrollTl
          .fromTo(visual, 
            { x: 0, rotateY: 0, opacity: 1 }, 
            { x: '18vw', rotateY: -18, opacity: 0, ease: 'power2.in' }, 
            0.7
          )
          .fromTo(headline, 
            { x: 0, opacity: 1 }, 
            { x: '-12vw', opacity: 0, ease: 'power2.in' }, 
            0.7
          )
          .fromTo(body, 
            { y: 0, opacity: 1 }, 
            { y: '10vh', opacity: 0, ease: 'power2.in' }, 
            0.72
          );
      }
    }, section);

    return () => ctx.revert();
  }, [isReversed]);

  return (
    <section
      ref={sectionRef}
      id="services"
      className="section-pinned"
      style={{ 
        perspective: '1000px',
        zIndex 
      }}
    >
      <div className={`w-full h-full flex items-center px-[7vw] ${isReversed ? 'flex-row-reverse' : ''}`}>
        {/* Text Content */}
        <div className={`w-full lg:w-[44vw] flex flex-col justify-center ${isReversed ? 'lg:ml-auto' : ''}`}>
          {/* Headline Block */}
          <div ref={headlineRef} className="mb-6 will-change-transform">
            <span className="mono-label text-cyan mb-3 block">{label}</span>
            <h2 className="font-display text-display-2 font-bold text-white mb-3">
              {title}
            </h2>
            <p className="text-lg text-white/70">
              {subtitle}
            </p>
          </div>

          {/* Body */}
          <div ref={bodyRef} className="will-change-transform">
            <p className="text-body text-white/60 mb-6 max-w-[34vw]">
              {description}
            </p>

            {/* Features */}
            <div className="flex flex-wrap gap-2 mb-6">
              {features.map((feature, index) => (
                <span
                  key={index}
                  className="px-4 py-2 rounded-full glass-button text-sm text-white/80 flex items-center gap-2"
                >
                  {index === 0 && icon}
                  {feature}
                </span>
              ))}
            </div>

            {/* CTA */}
            <button className="group flex items-center gap-2 text-cyan hover:text-white transition-colors">
              Learn more
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>

        {/* Visual */}
        <div
          ref={visualRef}
          className={`hidden lg:block absolute ${isReversed ? 'left-[6vw]' : 'right-[6vw]'} top-[16vh] w-[42vw] h-[68vh] will-change-transform`}
          style={{ transformStyle: 'preserve-3d' }}
        >
          {/* Glow behind visual */}
          <div className="absolute inset-0 bg-indigo/20 blur-[80px] rounded-full scale-75" />
          
          {/* 3D Image */}
          <img
            src={visualSrc}
            alt={title}
            className="relative z-10 w-full h-full object-contain float-animation-slow"
          />
        </div>
      </div>
    </section>
  );
};

const ServicesSection = () => {
  const services = [
    {
      label: 'E-COMMERCE',
      title: 'E-commerce Engines',
      subtitle: 'Checkout experiences that protect margin and drive repeat buys.',
      description: 'We rebuild the moments that matter: product discovery, cart confidence, and one-tap checkout—without bloated plugins.',
      features: ['Headless storefronts', 'Subscription logic', 'Global tax & shipping'],
      icon: <ShoppingCart size={16} />,
      visualSrc: '/checkout_block.png',
      isReversed: false,
      zIndex: 20
    },
    {
      label: 'MOBILE',
      title: 'Mobile Ecosystems',
      subtitle: 'Native-feeling apps shipped with ruthless consistency.',
      description: 'Design systems, component libraries, and motion patterns that make your product feel inevitable on every screen.',
      features: ['iOS & Android', 'React Native', 'Flutter'],
      icon: <Smartphone size={16} />,
      visualSrc: '/phone_ecosystem.png',
      isReversed: true,
      zIndex: 30
    },
    {
      label: 'SYSTEMS',
      title: 'Custom Web Systems',
      subtitle: 'Connect tools, automate workflows, and scale without surprises.',
      description: 'We architect the layer between your frontend and your data—secure, fast, and built to evolve as your business changes.',
      features: ['APIs', 'Integrations', 'Automation', 'Scale'],
      icon: <Server size={16} />,
      visualSrc: '/systems_block.png',
      isReversed: false,
      zIndex: 40
    },
    {
      label: 'BRAND',
      title: 'Brand & Growth',
      subtitle: 'Launch faster with a system that stays consistent.',
      description: 'Identity, landing pages, and performance creative—built as a system so every campaign feels like the same product.',
      features: ['Brand Strategy', 'Landing Pages', 'Performance Creative'],
      icon: <Target size={16} />,
      visualSrc: '/brand_block.png',
      isReversed: true,
      zIndex: 50
    }
  ];

  return (
    <>
      {services.map((service, index) => (
        <ServiceCard key={index} {...service} />
      ))}
    </>
  );
};

export default ServicesSection;
