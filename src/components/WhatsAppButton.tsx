import { useEffect, useState } from 'react';
import { MessageCircle } from 'lucide-react';

const WhatsAppButton = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show button after scrolling past hero section
      setIsVisible(window.scrollY > window.innerHeight * 0.5);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleClick = () => {
    // Open WhatsApp with a pre-filled message
    const phoneNumber = '15551234567'; // Replace with actual number
    const message = encodeURIComponent('Hi AEXA team, I\'d like to discuss a project.');
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, '_blank');
  };

  return (
    <button
      onClick={handleClick}
      className={`fixed bottom-6 right-6 z-[200] whatsapp-button rounded-full px-4 py-3 flex items-center gap-3 transition-all duration-500 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10 pointer-events-none'
      }`}
    >
      {/* WhatsApp Icon */}
      <div className="w-10 h-10 rounded-full bg-whatsapp flex items-center justify-center">
        <MessageCircle size={20} className="text-white fill-white" />
      </div>
      
      {/* Text */}
      <span className="text-white font-medium text-sm pr-2">
        Chat with Lead Engineer
      </span>
      
      {/* Glow effect */}
      <div className="absolute inset-0 rounded-full bg-whatsapp/20 blur-xl -z-10" />
    </button>
  );
};

export default WhatsAppButton;
