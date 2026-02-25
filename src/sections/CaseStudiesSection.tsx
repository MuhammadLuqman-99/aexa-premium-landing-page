import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, TrendingUp } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface CaseStudyProps {
  title: string;
  subtitle: string;
  tags: string[];
  metric: string;
  metricLabel: string;
  imageSrc: string;
  isReversed?: boolean;
}

const CaseStudyCard = ({ 
  title, 
  subtitle, 
  tags, 
  metric, 
  metricLabel, 
  imageSrc, 
  isReversed = false 
}: CaseStudyProps) => {
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(card,
        { y: 60, opacity: 0, rotateX: 10 },
        {
          y: 0,
          opacity: 1,
          rotateX: 0,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: card,
            start: 'top 85%',
            end: 'top 50%',
            scrub: true,
          }
        }
      );

      // Parallax for image
      const image = card.querySelector('.case-image');
      if (image) {
        gsap.fromTo(image,
          { y: 20 },
          {
            y: -20,
            ease: 'none',
            scrollTrigger: {
              trigger: card,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            }
          }
        );
      }
    }, card);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={cardRef}
      className={`glass-card w-full min-h-[520px] lg:h-[56vh] flex flex-col lg:flex-row overflow-hidden will-change-transform ${isReversed ? 'lg:flex-row-reverse' : ''}`}
    >
      {/* Text Content */}
      <div className="flex-1 p-8 lg:p-12 flex flex-col justify-center">
        <div className="mb-6">
          <h3 className="font-display text-3xl lg:text-4xl font-bold text-white mb-2">
            {title}
          </h3>
          <p className="text-lg text-white/60">{subtitle}</p>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-8">
          {tags.map((tag, index) => (
            <span
              key={index}
              className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-sm text-white/70"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Metric */}
        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 rounded-full bg-cyan/20 flex items-center justify-center">
            <TrendingUp size={20} className="text-cyan" />
          </div>
          <div>
            <p className="text-2xl font-display font-bold text-cyan">{metric}</p>
            <p className="text-sm text-white/50">{metricLabel}</p>
          </div>
        </div>

        {/* CTA */}
        <button className="group flex items-center gap-2 text-white/70 hover:text-cyan transition-colors w-fit">
          View case study
          <ArrowUpRight size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
        </button>
      </div>

      {/* Image */}
      <div className="flex-1 relative overflow-hidden">
        <img
          src={imageSrc}
          alt={title}
          className="case-image absolute inset-0 w-full h-full object-cover"
        />
        {/* Gradient overlay */}
        <div className={`absolute inset-0 bg-gradient-to-${isReversed ? 'r' : 'l'} from-[#0A0A0A]/80 via-transparent to-transparent`} />
      </div>
    </div>
  );
};

const CaseStudiesSection = () => {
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

  const caseStudies = [
    {
      title: 'Nova Pay',
      subtitle: 'Dashboard',
      tags: ['Fintech', 'B2B', 'Design System'],
      metric: '+40%',
      metricLabel: 'conversion increase',
      imageSrc: '/case_fintech.jpg',
      isReversed: false
    },
    {
      title: 'Lumen Atelier',
      subtitle: 'Retail',
      tags: ['Luxury', 'Mobile', 'Checkout'],
      metric: '2.3×',
      metricLabel: 'average order value',
      imageSrc: '/case_luxury.jpg',
      isReversed: true
    }
  ];

  return (
    <section
      ref={sectionRef}
      id="case-studies"
      className="relative z-[60] py-[8vh] lg:py-[10vh]"
    >
      {/* Title Block */}
      <div ref={titleRef} className="px-[7vw] mb-[6vh] will-change-transform">
        <h2 className="font-display text-display-2 font-bold text-white mb-4">
          Selected Work
        </h2>
        <p className="text-body text-white/60 max-w-[46vw]">
          A few recent builds—designed for conversion, engineered for scale.
        </p>
      </div>

      {/* Case Study Cards */}
      <div className="px-[7vw] space-y-8">
        {caseStudies.map((study, index) => (
          <CaseStudyCard key={index} {...study} />
        ))}
      </div>
    </section>
  );
};

export default CaseStudiesSection;
