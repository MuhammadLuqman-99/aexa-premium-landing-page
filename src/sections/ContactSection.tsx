import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Send, Mail, MapPin, Phone } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';

gsap.registerPlugin(ScrollTrigger);

const ContactSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    budget: '',
    message: ''
  });

  useEffect(() => {
    const section = sectionRef.current;
    const title = titleRef.current;
    const form = formRef.current;
    if (!section || !title || !form) return;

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

      gsap.fromTo(form,
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: form,
            start: 'top 85%',
            end: 'top 60%',
            scrub: true,
          }
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsDialogOpen(true);
    setFormData({
      name: '',
      email: '',
      company: '',
      budget: '',
      message: ''
    });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="relative z-[80] py-[8vh] lg:py-[10vh]"
    >
      {/* Title Block */}
      <div ref={titleRef} className="px-[7vw] mb-[6vh] will-change-transform">
        <h2 className="font-display text-display-2 font-bold text-white mb-4">
          Start a Project
        </h2>
        <p className="text-body text-white/60 max-w-[46vw]">
          Tell us what you're building. We'll reply within 2 business days.
        </p>
      </div>

      {/* Contact Form */}
      <div className="px-[7vw]">
        <form
          ref={formRef}
          onSubmit={handleSubmit}
          className="glass-card p-8 lg:p-12 max-w-[920px] will-change-transform"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            {/* Name */}
            <div>
              <label className="block text-sm text-white/60 mb-2">Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-white/30 focus:outline-none focus:border-cyan/50 focus:ring-1 focus:ring-cyan/50 transition-all"
                placeholder="Your name"
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm text-white/60 mb-2">Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-white/30 focus:outline-none focus:border-cyan/50 focus:ring-1 focus:ring-cyan/50 transition-all"
                placeholder="you@company.com"
              />
            </div>

            {/* Company */}
            <div>
              <label className="block text-sm text-white/60 mb-2">Company</label>
              <input
                type="text"
                name="company"
                value={formData.company}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-white/30 focus:outline-none focus:border-cyan/50 focus:ring-1 focus:ring-cyan/50 transition-all"
                placeholder="Your company"
              />
            </div>

            {/* Budget */}
            <div>
              <label className="block text-sm text-white/60 mb-2">Budget Range</label>
              <select
                name="budget"
                value={formData.budget}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-cyan/50 focus:ring-1 focus:ring-cyan/50 transition-all appearance-none cursor-pointer"
              >
                <option value="" className="bg-[#0A0A0A]">Select budget range</option>
                <option value="15k-30k" className="bg-[#0A0A0A]">$15K - $30K</option>
                <option value="30k-50k" className="bg-[#0A0A0A]">$30K - $50K</option>
                <option value="50k-100k" className="bg-[#0A0A0A]">$50K - $100K</option>
                <option value="100k+" className="bg-[#0A0A0A]">$100K+</option>
              </select>
            </div>
          </div>

          {/* Message */}
          <div className="mb-8">
            <label className="block text-sm text-white/60 mb-2">Message</label>
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              required
              rows={5}
              className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-white/30 focus:outline-none focus:border-cyan/50 focus:ring-1 focus:ring-cyan/50 transition-all resize-none"
              placeholder="Tell us about your project..."
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="group px-8 py-4 rounded-full bg-cyan/20 border border-cyan/50 text-white font-medium flex items-center gap-3 hover:bg-cyan/30 hover:shadow-glow-cyan transition-all duration-300"
          >
            Send Inquiry
            <Send size={18} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </form>
      </div>

      {/* Footer */}
      <footer className="px-[7vw] pt-[6vh] pb-[8vh]">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8">
          {/* Logo & Info */}
          <div>
            <h3 className="font-display text-2xl font-bold text-white mb-2">AEXA</h3>
            <p className="text-white/50 text-sm">Engineering Digital Dominance</p>
          </div>

          {/* Contact Info */}
          <div className="flex flex-col sm:flex-row gap-6">
            <div className="flex items-center gap-2 text-white/50 text-sm">
              <Mail size={16} />
              <span>hello@aexa.studio</span>
            </div>
            <div className="flex items-center gap-2 text-white/50 text-sm">
              <Phone size={16} />
              <span>+1 (555) 123-4567</span>
            </div>
            <div className="flex items-center gap-2 text-white/50 text-sm">
              <MapPin size={16} />
              <span>San Francisco, CA</span>
            </div>
          </div>

          {/* Links */}
          <div className="flex items-center gap-6">
            <a href="#" className="text-white/50 hover:text-white text-sm transition-colors">Privacy</a>
            <a href="#" className="text-white/50 hover:text-white text-sm transition-colors">Terms</a>
            <a href="#" className="text-white/50 hover:text-white text-sm transition-colors">LinkedIn</a>
            <a href="#" className="text-white/50 hover:text-white text-sm transition-colors">Dribbble</a>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-8 pt-8 border-t border-white/10">
          <p className="text-white/30 text-sm text-center">
            © {new Date().getFullYear()} AEXA Studio. All rights reserved.
          </p>
        </div>
      </footer>

      {/* Success Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="glass-card border-white/10 bg-[#0A0A0A]/95">
          <DialogHeader>
            <DialogTitle className="font-display text-2xl text-white">Message Sent!</DialogTitle>
            <DialogDescription className="text-white/60">
              Thank you for reaching out. We'll get back to you within 2 business days.
            </DialogDescription>
          </DialogHeader>
          <div className="mt-4">
            <button
              onClick={() => setIsDialogOpen(false)}
              className="w-full py-3 rounded-full bg-cyan/20 border border-cyan/50 text-white font-medium hover:bg-cyan/30 transition-all"
            >
              Got it
            </button>
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default ContactSection;
