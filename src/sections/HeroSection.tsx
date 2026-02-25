import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, ChevronRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const HeroSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const subheadlineRef = useRef<HTMLParagraphElement>(null);
  const bodyRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const visualRef = useRef<HTMLDivElement>(null);
  const microcopyRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const headline = headlineRef.current;
    const subheadline = subheadlineRef.current;
    const body = bodyRef.current;
    const cta = ctaRef.current;
    const visual = visualRef.current;
    const microcopy = microcopyRef.current;

    if (!section || !headline || !subheadline || !body || !cta || !visual || !microcopy) return;

    const ctx = gsap.context(() => {
      // Auto-play entrance animation on load
      const loadTl = gsap.timeline({ defaults: { ease: 'power2.out' } });

      loadTl
        .fromTo(headline, 
          { y: 40, opacity: 0 }, 
          { y: 0, opacity: 1, duration: 0.8 }, 
          0.2
        )
        .fromTo(subheadline, 
          { y: 30, opacity: 0 }, 
          { y: 0, opacity: 1, duration: 0.7 }, 
          0.4
        )
        .fromTo(body, 
          { y: 24, opacity: 0 }, 
          { y: 0, opacity: 1, duration: 0.6 }, 
          0.55
        )
        .fromTo(cta, 
          { scale: 0.96, opacity: 0 }, 
          { scale: 1, opacity: 1, duration: 0.6 }, 
          0.7
        )
        .fromTo(microcopy, 
          { y: 16, opacity: 0 }, 
          { y: 0, opacity: 1, duration: 0.5 }, 
          0.85
        )
        .fromTo(visual, 
          { x: '10vw', rotateY: 18, opacity: 0 }, 
          { x: 0, rotateY: 0, opacity: 1, duration: 1 }, 
          0.3
        );

      // Scroll-driven exit animation
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=130%',
          pin: true,
          scrub: 0.6,
          onLeaveBack: () => {
            // Reset all elements to visible when scrolling back to top
            gsap.set([headline, subheadline, body, cta, microcopy, visual], {
              opacity: 1, x: 0, y: 0, rotateY: 0, scale: 1
            });
          }
        }
      });

      // ENTRANCE (0-30%): Hold (already visible from load animation)
      // SETTLE (30-70%): Hold
      // EXIT (70-100%): Elements exit

      scrollTl
        .fromTo(headline.parentElement, 
          { x: 0, opacity: 1 }, 
          { x: '-18vw', opacity: 0, ease: 'power2.in' }, 
          0.7
        )
        .fromTo(subheadline, 
          { x: 0, opacity: 1 }, 
          { x: '-14vw', opacity: 0, ease: 'power2.in' }, 
          0.72
        )
        .fromTo(body, 
          { y: 0, opacity: 1 }, 
          { y: '10vh', opacity: 0, ease: 'power2.in' }, 
          0.74
        )
        .fromTo(cta, 
          { y: 0, opacity: 1 }, 
          { y: '10vh', opacity: 0, ease: 'power2.in' }, 
          0.76
        )
        .fromTo(microcopy, 
          { y: 0, opacity: 1 }, 
          { y: '8vh', opacity: 0, ease: 'power2.in' }, 
          0.78
        )
        .fromTo(visual, 
          { x: 0, y: 0, rotateY: 0, scale: 1, opacity: 1 }, 
          { x: '10vw', y: '-6vh', rotateY: -14, scale: 0.96, opacity: 0, ease: 'power2.in' }, 
          0.7
        );
    }, section);

    return () => ctx.revert();
  }, []);

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={sectionRef}
      className="section-pinned z-10"
      style={{ perspective: '1000px' }}
    >
      <div className="w-full h-full flex items-center px-[7vw]">
        {/* Left Content */}
        <div className="w-full lg:w-[46vw] flex flex-col justify-center">
          {/* Headline Block */}
          <div className="mb-6">
            <h1
              ref={headlineRef}
              className="font-display text-display-1 font-bold text-white mb-4 will-change-transform"
            >
              Engineering Digital{' '}
              <span className="accent-gradient">Dominance.</span>
            </h1>
            <p
              ref={subheadlineRef}
              className="text-lg md:text-xl text-white/80 font-light will-change-transform"
            >
              Bespoke e-commerce, mobile apps, and systems for scale-ups.
            </p>
          </div>

          {/* Body */}
          <p
            ref={bodyRef}
            className="text-body text-white/60 max-w-[34vw] mb-8 will-change-transform hidden lg:block"
          >
            We design interfaces that convert—then build the systems to scale them. 
            From first click to enterprise infrastructure.
          </p>

          {/* CTA Row */}
          <div ref={ctaRef} className="flex items-center gap-4 mb-6 will-change-transform">
            <button
              onClick={() => scrollToSection('#contact')}
              className="group px-6 py-3 rounded-full bg-cyan/20 border border-cyan/50 text-white font-medium flex items-center gap-2 hover:bg-cyan/30 hover:shadow-glow-cyan transition-all duration-300"
            >
              Start Project
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              onClick={() => scrollToSection('#case-studies')}
              className="group flex items-center gap-1 text-white/70 hover:text-white transition-colors"
            >
              View Work
              <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          {/* Microcopy */}
          <p
            ref={microcopyRef}
            className="mono-label text-white/40 will-change-transform"
          >
            Available for Q2 engagements
          </p>
        </div>

        {/* Right Visual */}
        <div
          ref={visualRef}
          className="hidden lg:block absolute right-[6vw] top-[18vh] w-[40vw] h-[64vh] will-change-transform"
          style={{ transformStyle: 'preserve-3d' }}
        >
          {/* Glow behind visual */}
          <div className="absolute inset-0 bg-indigo/30 blur-[100px] rounded-full scale-75" />
          
          {/* 3D Abstract Image */}
          <img
            src="/hero_abstract.png"
            alt="3D Data Cluster"
            className="relative z-10 w-full h-full object-contain float-animation"
          />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
