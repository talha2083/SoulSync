import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Leaf, Heart, Sparkles, BookOpen, Mail, ArrowRight, Instagram, Facebook, Linkedin } from 'lucide-react';

// --- Components ---

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Home', href: '#' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Resources', href: '#resources' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-500 ${scrolled ? 'bg-brand-cream/90 backdrop-blur-md py-4 shadow-sm' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <a href="#" className="flex items-center gap-2 group">
          <Leaf className="w-6 h-6 text-brand-sage group-hover:rotate-12 transition-transform duration-300" />
          <span className="font-serif text-2xl tracking-tight font-medium">SoulSync</span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <a key={item.name} href={item.href} className="nav-link text-sm uppercase tracking-widest font-medium">
              {item.name}
            </a>
          ))}
          <button className="bg-brand-sage text-white px-6 py-2 rounded-full text-sm font-medium hover:bg-brand-sage/90 transition-colors shadow-sm">
            Book a Session
          </button>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-brand-cream border-t border-brand-mist p-6 md:hidden flex flex-col gap-4 shadow-xl"
          >
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="text-lg font-serif"
                onClick={() => setIsOpen(false)}
              >
                {item.name}
              </a>
            ))}
            <button className="bg-brand-sage text-white px-6 py-3 rounded-full text-center font-medium">
              Book a Session
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1519834785169-98be25ec3f84?auto=format&fit=crop&q=80&w=2000" 
          alt="Peaceful nature background" 
          className="w-full h-full object-cover opacity-20"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-brand-cream/50 via-brand-cream to-brand-cream" />
      </div>

      {/* Background Elements */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-brand-sage/10 rounded-full blur-3xl animate-pulse z-0" />
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-brand-clay/10 rounded-full blur-3xl animate-pulse delay-1000 z-0" />
      
      <div className="max-w-7xl mx-auto px-6 text-center z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <span className="text-brand-sage uppercase tracking-[0.3em] text-xs font-semibold mb-6 block">
            Healing for the Modern Soul
          </span>
          <h1 className="text-5xl md:text-8xl font-serif font-light leading-tight mb-8">
            Reconnect with your <br />
            <span className="italic">inner wisdom</span>
          </h1>
          <p className="text-lg md:text-xl text-brand-stone/70 max-w-2xl mx-auto mb-10 font-light leading-relaxed">
            A soul-centered approach to therapy and spiritual guidance, helping you navigate life's transitions with grace, clarity, and deep emotional resonance.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <button className="bg-brand-sage text-white px-10 py-4 rounded-full text-lg font-medium hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
              Begin Your Journey
            </button>
            <button className="group flex items-center gap-2 text-brand-stone font-medium hover:text-brand-sage transition-colors">
              Explore Services <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </motion.div>
      </div>
      
      {/* Scroll Indicator */}
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-30"
      >
        <span className="text-[10px] uppercase tracking-widest">Scroll</span>
        <div className="w-px h-12 bg-brand-stone" />
      </motion.div>
    </section>
  );
};

const About = () => {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=1000" 
                alt="Therapy session" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-8 -right-8 w-48 h-48 glass-card rounded-2xl p-6 hidden lg:block">
              <p className="font-serif italic text-lg text-brand-sage mb-2">"Healing is not a destination, but a return to self."</p>
              <span className="text-xs uppercase tracking-widest opacity-50">— Dr. Elena Vance</span>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-serif mb-8">A sanctuary for <br />growth and healing</h2>
            <div className="space-y-6 text-brand-stone/80 leading-relaxed font-light">
              <p>
                At SoulSync, we believe that true wellness encompasses the mind, body, and spirit. Our approach integrates traditional therapeutic modalities with ancient spiritual wisdom to create a holistic path toward healing.
              </p>
              <p>
                Founded by Dr. Elena Vance, our practice is dedicated to providing a safe, compassionate space for individuals seeking to explore their emotional depth and spiritual potential. Whether you're navigating trauma, seeking purpose, or simply looking for a more centered way of being, we are here to guide you.
              </p>
            </div>
            <div className="mt-10 grid grid-cols-2 gap-8">
              <div>
                <h4 className="text-3xl font-serif text-brand-sage mb-1">12+</h4>
                <p className="text-xs uppercase tracking-widest opacity-60">Years Experience</p>
              </div>
              <div>
                <h4 className="text-3xl font-serif text-brand-sage mb-1">500+</h4>
                <p className="text-xs uppercase tracking-widest opacity-60">Souls Guided</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Services = () => {
  const services = [
    {
      title: "Holistic Psychotherapy",
      description: "Traditional talk therapy infused with mindfulness and somatic awareness to heal the root of emotional distress.",
      icon: <Heart className="w-6 h-6" />,
    },
    {
      title: "Spiritual Mentorship",
      description: "Deep exploration of your spiritual path, helping you connect with your purpose and inner guidance system.",
      icon: <Sparkles className="w-6 h-6" />,
    },
    {
      title: "Energy Healing",
      description: "Subtle energy work designed to release blockages and restore the natural flow of your vital life force.",
      icon: <Leaf className="w-6 h-6" />,
    },
    {
      title: "Mindfulness Workshops",
      description: "Group sessions focused on developing presence, resilience, and a deeper connection to the present moment.",
      icon: <BookOpen className="w-6 h-6" />,
    },
  ];

  return (
    <section id="services" className="py-24 bg-brand-cream">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif mb-6">Pathways to Clarity</h2>
          <p className="text-brand-stone/60 max-w-xl mx-auto font-light">
            Each soul is unique. We offer diverse modalities to meet you exactly where you are on your journey.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white p-8 rounded-3xl hover:shadow-xl transition-all duration-500 group border border-brand-mist/50"
            >
              <div className="w-12 h-12 bg-brand-cream rounded-2xl flex items-center justify-center text-brand-sage mb-6 group-hover:bg-brand-sage group-hover:text-white transition-colors duration-300">
                {service.icon}
              </div>
              <h3 className="text-xl font-serif mb-4">{service.title}</h3>
              <p className="text-sm text-brand-stone/70 leading-relaxed font-light mb-6">
                {service.description}
              </p>
              <a href="#" className="text-xs uppercase tracking-widest font-semibold text-brand-sage flex items-center gap-2">
                Learn More <ArrowRight className="w-3 h-3" />
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Gallery = () => {
  const images = [
    "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1528715471579-d1bcf0ba5e83?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&q=80&w=800",
  ];

  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif mb-6">The Atmosphere</h2>
          <p className="text-brand-stone/60 max-w-xl mx-auto font-light">
            A glimpse into the serene environment where your healing journey unfolds.
          </p>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {images.map((src, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="aspect-square rounded-2xl overflow-hidden shadow-lg"
            >
              <img 
                src={src} 
                alt={`Gallery image ${index + 1}`} 
                className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Resources = () => {
  const posts = [
    {
      title: "The Art of Sacred Pausing",
      category: "Mindfulness",
      date: "March 15, 2024",
      image: "https://images.unsplash.com/photo-1508672019048-805c876b67e2?auto=format&fit=crop&q=80&w=800",
    },
    {
      title: "Healing Through Ancestral Wisdom",
      category: "Spiritual Growth",
      date: "March 10, 2024",
      image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&q=80&w=800",
    },
    {
      title: "Navigating the Dark Night of the Soul",
      category: "Therapy",
      date: "March 05, 2024",
      image: "https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&q=80&w=800",
    },
  ];

  return (
    <section id="resources" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div>
            <h2 className="text-4xl md:text-5xl font-serif mb-4">Soulful Resources</h2>
            <p className="text-brand-stone/60 font-light">Insights and wisdom for your daily practice.</p>
          </div>
          <button className="text-brand-sage font-medium flex items-center gap-2 border-b border-brand-sage pb-1">
            View All Articles <ArrowRight className="w-4 h-4" />
          </button>
        </div>
        
        <div className="grid md:grid-cols-3 gap-10">
          {posts.map((post, index) => (
            <motion.div
              key={post.title}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group cursor-pointer"
            >
              <div className="aspect-[16/10] rounded-2xl overflow-hidden mb-6">
                <img 
                  src={post.image} 
                  alt={post.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="space-y-3">
                <span className="text-[10px] uppercase tracking-[0.2em] text-brand-sage font-bold">{post.category}</span>
                <h3 className="text-2xl font-serif group-hover:text-brand-sage transition-colors">{post.title}</h3>
                <p className="text-xs text-brand-stone/50">{post.date}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  return (
    <section id="contact" className="py-24 bg-brand-cream relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="bg-white rounded-[3rem] p-8 md:p-20 shadow-2xl overflow-hidden relative">
          <div className="absolute top-0 right-0 w-64 h-64 bg-brand-sage/5 rounded-full -mr-32 -mt-32 blur-3xl" />
          
          <div className="grid lg:grid-cols-2 gap-16">
            <div>
              <h2 className="text-4xl md:text-5xl font-serif mb-8">Let's begin your <br /><span className="italic">transformation</span></h2>
              <p className="text-brand-stone/70 mb-10 font-light leading-relaxed">
                Ready to take the first step? Reach out to schedule a consultation or to learn more about how we can support your journey.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-brand-cream flex items-center justify-center text-brand-sage">
                    <Mail className="w-5 h-5" />
                  </div>
                  <span className="text-brand-stone font-light">hello@soulsync.com</span>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-brand-cream flex items-center justify-center text-brand-sage">
                    <Instagram className="w-5 h-5" />
                  </div>
                  <span className="text-brand-stone font-light">@soulsync_healing</span>
                </div>
              </div>
            </div>
            
            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest font-semibold opacity-50">Name</label>
                  <input type="text" className="w-full bg-brand-cream/50 border-b border-brand-mist py-3 px-4 focus:outline-none focus:border-brand-sage transition-colors" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest font-semibold opacity-50">Email</label>
                  <input type="email" className="w-full bg-brand-cream/50 border-b border-brand-mist py-3 px-4 focus:outline-none focus:border-brand-sage transition-colors" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest font-semibold opacity-50">Message</label>
                <textarea rows={4} className="w-full bg-brand-cream/50 border-b border-brand-mist py-3 px-4 focus:outline-none focus:border-brand-sage transition-colors resize-none"></textarea>
              </div>
              <button className="w-full bg-brand-sage text-white py-4 rounded-full font-medium hover:shadow-xl transition-all duration-300">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-brand-stone text-white py-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <Leaf className="w-6 h-6 text-brand-sage" />
              <span className="font-serif text-2xl tracking-tight">SoulSync</span>
            </div>
            <p className="text-white/60 max-w-sm font-light leading-relaxed">
              A holistic practice dedicated to the integration of mind, body, and spirit. Helping you return to your most authentic self.
            </p>
          </div>
          
          <div>
            <h4 className="font-serif text-lg mb-6">Navigation</h4>
            <ul className="space-y-4 text-white/50 text-sm font-light">
              <li><a href="#" className="hover:text-brand-sage transition-colors">Home</a></li>
              <li><a href="#about" className="hover:text-brand-sage transition-colors">About</a></li>
              <li><a href="#services" className="hover:text-brand-sage transition-colors">Services</a></li>
              <li><a href="#resources" className="hover:text-brand-sage transition-colors">Resources</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-serif text-lg mb-6">Connect</h4>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-brand-sage hover:border-brand-sage transition-all duration-300">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-brand-sage hover:border-brand-sage transition-all duration-300">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-brand-sage hover:border-brand-sage transition-all duration-300">
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
        
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] uppercase tracking-widest text-white/30">
          <p>© 2024 SoulSync Healing. All rights reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

// --- Main App ---

export default function App() {
  return (
    <div className="selection:bg-brand-sage/20 selection:text-brand-sage">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Gallery />
        <Resources />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
