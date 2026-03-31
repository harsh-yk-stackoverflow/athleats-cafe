import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowRight, 
  Menu as MenuIcon, 
  X, 
  CheckCircle2, 
  FlaskConical, 
  Activity, 
  Users, 
  Podcast,
  ChevronRight,
  MapPin,
  Clock,
  Phone
} from 'lucide-react';
import { Bowl, Event } from './types';

const BOWLS: Bowl[] = [
  {
    id: 'iron-giant',
    name: 'The Iron Giant',
    price: 16,
    description: 'Steak, roasted beets, baby spinach, and goat cheese on a bed of wild rice.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBRm8857IfFtKOjshNO-FXG7plqp0yu1yNzXOt10_Ei1Suq3mGi26ZDpG5oLufWgiDLF9jYke2zmBh3cXQzncXcuwmj685aI-iQLWuvZznMcwxe2qAzeJsV374ZR2p0EXFJoU0YCiEdCUIRxch2vsyrOl__m27kfbMGjfTLFL8CRpgH4sAjq6mtbI5tvDSOLyAWd3FatYjCrrGGGDHreSNX4plvzqOUGgWO1xuXqAreu42zhYbDrHB84pWtpCWFn_RKEjECHyHp6Ag',
    tags: ['High Protein']
  },
  {
    id: 'omega-zen',
    name: 'Omega Zen',
    price: 18,
    description: 'Sustainable salmon, edamame, avocado, seaweed salad, and brown rice.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBGP1YSlZgQTdY3VTidZQma8BdAhLxph0fYGqcRACJUwR3vMJUd_jQmxAFbPx6D2xXoYz_J6Bq80bInkb1lI5pq2tQao8HHasZXyyejLN-hKFK_STY8U8r07m3B11ucpF9UPeJtanvcnsFa0opPoXVOo9NhCjvrW_oaNj9CYPfU4igWNgGJwfF-4puP2RQM1KcZsoWAJho-oaU46pEZUfzgsix9nu_SEkIjxaH1F4pjERYBccXRRacSaKbVyuC-nnWHhZK8nwvqNfs',
    tags: ['High Protein']
  },
  {
    id: 'clean-sweep',
    name: 'The Clean Sweep',
    price: 15,
    description: 'Lentils, roasted cauliflower, kale, almonds, and lemon-tahini dressing.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAkOGu61DZVsxNfijrMgrtz4cYmaqoS8NlODjjuI4natqBQGU70VbW_cx8OJQNXUw4kiDt8Qvk3JXiueOyu1O1-sFLINUzC43HW_D3ROixcUjxhDuH747BrZ0DKE9zRXizzVu9Urmb1PdYZUjNkTAAictjB80A2N4Ku9ZNpNfD6IUsUEAroyHQXbxREtTKAdmlaNACbeb6GvQoKUT4wUH5mO19sFrP1nBm2hu7zoDQjaUih4IhSIfyp9IiNPZbz9bfx7X0JaCNVjaU',
    tags: ['Vegan Option']
  }
];

const EVENTS: Event[] = [
  {
    id: 'warrior-run',
    title: 'The Weekend Warrior Run',
    description: '5K community run followed by 50% off all Post-Workout Recovery bowls.',
    time: 'Saturdays @ 8AM',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBKW1kSRxSlhDaP2g_28OTMISoFQ17Octu5XZ05O5gqr-Mrvgc-QTFsC-A6FyJRUvn5uSnpNTc__tTh_v9mdBA3JRux1MnusgtWI3eEXjuGd0_5Z0GbIey1HTGNWnZxhwjbonUcjZSCg8KWswW5u-BiO3D3rmoCUtqpGLhSzNtuAH3GCuY-hbESWD3a4HX2jlTMbuGNJzrAPuiVAL53KYpmdet333otuF_bxzErZIGBEtR3gs1wVyUdB-Jg_yj5wjCGy-yxvoMEkgo',
    type: 'large'
  },
  {
    id: 'recovery-yoga',
    title: 'Mindful Recovery Yoga',
    description: 'Guided mobility session focused on athletic recovery.',
    time: 'Tuesday Evenings',
    icon: 'activity',
    type: 'medium'
  },
  {
    id: 'nutrition-seminars',
    title: 'Live Nutrition Seminars',
    description: '',
    time: '',
    icon: 'podcast',
    type: 'small'
  },
  {
    id: 'founders-dinner',
    title: "Founder's Table Dinner",
    description: '',
    time: '',
    icon: 'users',
    type: 'small',
    bgColor: 'bg-primary-container',
    textColor: 'text-on-primary-container'
  }
];

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isOrderModalOpen, setIsOrderModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (message: string) => {
    setToastMessage(message);
    setTimeout(() => setToastMessage(null), 3000);
  };

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen selection:bg-secondary selection:text-white">
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${
        scrolled ? 'bg-surface/80 backdrop-blur-xl py-4 shadow-sm' : 'bg-transparent py-6'
      }`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <div className="text-2xl font-black tracking-tighter text-primary">
            Athleats Cafe
          </div>
          
          <div className="hidden md:flex gap-10 items-center">
            {['Menu', 'Our Story', 'Community', 'Location'].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase().replace(' ', '-')}`}
                className="text-sm font-bold uppercase tracking-widest text-on-surface/60 hover:text-primary transition-colors relative group"
              >
                {item}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
            <button 
              onClick={() => setIsOrderModalOpen(true)}
              className="bg-primary text-on-primary px-6 py-2.5 rounded-md font-bold text-sm uppercase tracking-widest hover:scale-95 transition-transform"
            >
              Order Now
            </button>
          </div>

          <button 
            className="md:hidden text-primary"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X /> : <MenuIcon />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-surface pt-24 px-6 md:hidden"
          >
            <div className="flex flex-col gap-8">
              {['Menu', 'Our Story', 'Community', 'Location'].map((item) => (
                <a 
                  key={item} 
                  href={`#${item.toLowerCase().replace(' ', '-')}`}
                  className="text-3xl font-black tracking-tighter text-primary"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item}
                </a>
              ))}
              <button 
                onClick={() => { setIsOrderModalOpen(true); setIsMenuOpen(false); }}
                className="bg-primary text-on-primary w-full py-4 rounded-md font-bold text-lg uppercase tracking-widest"
              >
                Order Now
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <main>
        {/* Hero Section */}
        <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 px-6 overflow-hidden">
          <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="z-10"
            >
              <h1 className="text-6xl md:text-8xl font-black text-primary leading-[0.85] tracking-tighter mb-8">
                FUEL YOUR <br/> AMBITION.
              </h1>
              <p className="text-xl text-on-surface-variant max-w-md mb-10 leading-relaxed">
                High-performance nutrition met with artisanal craft. We curate every ingredient to power your peak performance and recovery.
              </p>
              <div className="flex flex-wrap gap-4">
                <button 
                  onClick={() => document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' })}
                  className="bg-primary text-on-primary px-8 py-4 rounded-md font-bold text-lg hover:scale-95 transition-transform shadow-lg shadow-primary/10"
                >
                  View Seasonal Menu
                </button>
                <button 
                  onClick={() => document.getElementById('our-story')?.scrollIntoView({ behavior: 'smooth' })}
                  className="bg-surface-container-highest text-on-surface px-8 py-4 rounded-md font-bold text-lg hover:bg-surface-container-high transition-colors"
                >
                  Our Roastery
                </button>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="relative"
            >
              <div className="relative aspect-square md:aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl rotate-2 hover:rotate-0 transition-transform duration-700">
                <img 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBMgTgYfzhYzuNTKMEpswci7fIAPfwJqUgs0pqtFnIXGQBxKcMA65ChRqcTrmlNNwcGFNBsIbEu3TIGK2nDP7yCq4ehh9kHF21-EaybnvaR7L8U89N2IlhTlpUym0fXP9m98dHGAr6ThdywEXgEcDm01yye4r6W5ysPyB6sLMT3vu99MB0zwj_wwyAg3lio2GatlT1huu8q0JdUDjATSiGSuwwKc1GMUdttar-ZW5HE8OkVF-b9JxgCJqRQd_xAmqRsQ-DrM8Uo-Js" 
                  alt="Healthy Bowl"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.6 }}
                className="absolute -bottom-8 -left-8 md:bottom-12 md:-left-12 bg-primary-container p-8 text-on-primary-container max-w-xs rounded-xl shadow-xl z-20"
              >
                <span className="text-xs font-bold tracking-[0.2em] uppercase block mb-2 opacity-70">Daily Special</span>
                <h3 className="text-2xl font-black mb-3">The Recovery Bowl</h3>
                <p className="text-sm opacity-90 leading-relaxed">Sweet potato, kale, quinoa, and soft-boiled egg with turmeric dressing.</p>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* Nutritional Ribbon */}
        <div className="bg-primary-container py-6 overflow-hidden border-y border-outline-variant/10">
          <div className="flex whitespace-nowrap animate-marquee">
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex gap-16 items-center px-8">
                <span className="text-on-primary-container font-bold text-sm tracking-[0.3em] uppercase">Organic Sourcing</span>
                <div className="w-2 h-2 rounded-full bg-secondary" />
                <span className="text-on-primary-container font-bold text-sm tracking-[0.3em] uppercase">High Protein Kitchen</span>
                <div className="w-2 h-2 rounded-full bg-secondary" />
                <span className="text-on-primary-container font-bold text-sm tracking-[0.3em] uppercase">Zero Refined Sugar</span>
                <div className="w-2 h-2 rounded-full bg-secondary" />
                <span className="text-on-primary-container font-bold text-sm tracking-[0.3em] uppercase">Ethically Roasted Coffee</span>
                <div className="w-2 h-2 rounded-full bg-secondary" />
              </div>
            ))}
          </div>
        </div>

        {/* Bowls Section */}
        <section id="menu" className="py-24 md:py-32 bg-surface">
          <div className="max-w-7xl mx-auto px-6">
            <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
              <div>
                <span className="text-secondary font-bold tracking-[0.2em] uppercase text-sm mb-4 block">Engineered for taste</span>
                <h2 className="text-5xl md:text-6xl font-black text-primary tracking-tighter">Signature Performance Bowls</h2>
              </div>
              <div className="flex gap-3">
                <span className="px-5 py-2.5 rounded-full bg-secondary-fixed text-on-secondary-fixed font-bold text-xs uppercase tracking-widest">High Protein</span>
                <span className="px-5 py-2.5 rounded-full bg-surface-container-high text-on-surface font-bold text-xs uppercase tracking-widest">Vegan Option</span>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-10">
              {BOWLS.map((bowl, idx) => (
                <motion.div 
                  key={bowl.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="group"
                >
                  <div className="aspect-[4/5] overflow-hidden rounded-2xl mb-8 shadow-md">
                    <img 
                      src={bowl.image} 
                      alt={bowl.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="text-2xl font-black text-primary">{bowl.name}</h3>
                    <span className="text-xl font-bold text-primary">${bowl.price}</span>
                  </div>
                  <p className="text-on-surface-variant mb-8 leading-relaxed">{bowl.description}</p>
                  <button 
                    onClick={() => {
                        setIsOrderModalOpen(true);
                        showToast(`Selected ${bowl.name} for delivery`);
                    }}
                    className="w-full bg-surface-container-low p-5 rounded-xl flex justify-between items-center group-hover:bg-primary transition-all duration-300"
                  >
                    <span className="font-bold text-xs uppercase tracking-[0.2em] text-primary group-hover:text-on-primary">Order Delivery</span>
                    <ArrowRight className="w-5 h-5 text-primary group-hover:text-on-primary group-hover:translate-x-1 transition-all" />
                  </button>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Roastery Section */}
        <section id="our-story" className="py-24 md:py-32 bg-surface-container-low">
          <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-20 items-center">
            <div className="relative">
              <div className="aspect-square rounded-2xl overflow-hidden shadow-2xl">
                <img 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCMn2lnHvT1Fl_0yRBy7_hsA-42zTb2WG-QzOvEA1rQ_NXzhiWuoFHQCnZRPsKGfQqE9fsJ0MPEjRuiY_-5_PUPzQQGoHMa7cls12RPjl6LJTJkPyZZ724Ae5NPoUvzDQGNBtPK_JfRoFZnUPCnov4IzLtpgaTG0QEe6L_wBylDxEle1gVfzgJc_xdWomwacbRARH3TRO4KZlcJHnn6UI1forofc5Wg-bTjPQ621H4-c8xQZ6b-NlekL9skwrH_TZLpM4V-m6PLeT4" 
                  alt="Roastery"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <motion.div 
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="absolute top-1/2 -right-6 md:-right-12 transform -translate-y-1/2 bg-surface p-10 rounded-2xl shadow-2xl max-w-xs border-l-8 border-secondary"
              >
                <h4 className="font-black text-3xl mb-6 italic leading-tight text-primary">"Small batches, big focus."</h4>
                <p className="text-on-surface-variant text-sm leading-relaxed">We roast in-house every Tuesday to ensure maximum antioxidant retention and flavor profile.</p>
              </motion.div>
            </div>

            <div>
              <h2 className="text-5xl md:text-6xl font-black text-primary tracking-tighter mb-8 leading-none uppercase">THE ROASTERY AT ATHLEATS</h2>
              <p className="text-lg text-on-surface-variant mb-12 leading-relaxed">
                Our coffee isn't just a caffeine kick; it's a performance tool. We source single-origin beans known for clean energy and high polyphenol counts. Roasted locally, served fresh.
              </p>
              
              <div className="space-y-8 mb-12">
                <div className="flex items-start gap-5">
                  <div className="p-3 bg-secondary/10 rounded-lg">
                    <CheckCircle2 className="w-6 h-6 text-secondary" />
                  </div>
                  <div>
                    <h4 className="font-bold text-primary text-lg mb-1">Ethically Sourced</h4>
                    <p className="text-on-surface-variant text-sm">Direct trade relationships with farmers in Ethiopia and Colombia.</p>
                  </div>
                </div>
                <div className="flex items-start gap-5">
                  <div className="p-3 bg-secondary/10 rounded-lg">
                    <FlaskConical className="w-6 h-6 text-secondary" />
                  </div>
                  <div>
                    <h4 className="font-bold text-primary text-lg mb-1">Lab Tested</h4>
                    <p className="text-on-surface-variant text-sm">Mycotoxin and mold-free beans for a cleaner, sharper mental state.</p>
                  </div>
                </div>
              </div>

              <button 
                onClick={() => showToast('Redirecting to coffee shop checkout...')}
                className="bg-primary text-on-primary px-10 py-5 rounded-md font-bold uppercase tracking-[0.2em] text-sm hover:scale-95 transition-transform"
              >
                Shop Coffee Beans
              </button>
            </div>
          </div>
        </section>

        {/* Community Section */}
        <section id="community" className="py-24 md:py-32 bg-surface">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-20">
              <h2 className="text-5xl md:text-6xl font-black text-primary tracking-tighter mb-6 uppercase">More than a Cafe</h2>
              <p className="text-on-surface-variant max-w-2xl mx-auto text-lg">Athleats is a hub for high-performers. Join our weekly events designed to strengthen the body and the community.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 md:grid-rows-2 gap-6 h-auto md:h-[700px]">
              {/* Large Event Card */}
              <div className="md:col-span-2 md:row-span-2 relative rounded-3xl overflow-hidden group shadow-xl min-h-[400px]">
                <img 
                  src={EVENTS[0].image} 
                  alt={EVENTS[0].title}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/20 to-transparent" />
                <div className="absolute bottom-0 p-10 text-on-primary">
                  <span className="bg-secondary px-4 py-1.5 text-xs font-bold uppercase tracking-widest mb-6 inline-block rounded-full">
                    {EVENTS[0].time}
                  </span>
                  <h3 className="text-4xl font-black mb-4 leading-tight">{EVENTS[0].title}</h3>
                  <p className="max-w-md opacity-80 leading-relaxed">{EVENTS[0].description}</p>
                </div>
              </div>

              {/* Medium Event Card */}
              <div className="md:col-span-2 bg-surface-container-high rounded-3xl p-10 flex flex-col justify-between group hover:bg-secondary-fixed transition-all duration-500 shadow-md">
                <div className="flex justify-between items-start">
                  <div className="p-4 bg-primary/5 rounded-2xl group-hover:bg-white/20 transition-colors">
                    <Activity className="w-10 h-10 text-primary" />
                  </div>
                  <span className="font-bold text-primary tracking-widest uppercase text-xs">{EVENTS[1].time}</span>
                </div>
                <div>
                  <h3 className="text-3xl font-black text-primary mb-3">{EVENTS[1].title}</h3>
                  <p className="text-on-surface-variant group-hover:text-on-secondary-fixed transition-colors">{EVENTS[1].description}</p>
                </div>
              </div>

              {/* Small Event Cards */}
              <div className="md:col-span-1 bg-surface-container-low rounded-3xl p-8 flex flex-col justify-between group hover:bg-primary transition-all duration-500 shadow-md">
                <Podcast className="w-10 h-10 text-primary group-hover:text-on-primary transition-colors" />
                <h4 className="font-black text-xl text-primary group-hover:text-on-primary leading-tight transition-colors">{EVENTS[2].title}</h4>
              </div>

              <div className="md:col-span-1 bg-primary-container rounded-3xl p-8 flex flex-col justify-between shadow-md hover:scale-[1.02] transition-transform">
                <Users className="w-10 h-10 text-on-primary-container" />
                <h4 className="font-black text-xl text-on-primary-container leading-tight">{EVENTS[3].title}</h4>
              </div>
            </div>
          </div>
        </section>

        {/* Location Section */}
        <section id="location" className="py-24 md:py-32 bg-surface-container-high border-y border-outline-variant/10">
          <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-5xl md:text-6xl font-black text-primary tracking-tighter mb-8 uppercase">Find Us</h2>
              <p className="text-lg text-on-surface-variant mb-12 leading-relaxed">
                Located in the heart of downtown, our flagship space is designed for focus, recovery, and connection. Drop in post-workout or stay a while to work.
              </p>
              
              <div className="space-y-8">
                <div className="flex items-start gap-5">
                  <div className="p-3 bg-surface rounded-lg shrink-0">
                    <MapPin className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-bold text-primary text-lg mb-1">Address</h4>
                    <p className="text-on-surface-variant text-sm">100 Performance Way, Suite 100<br/>Athletics District, City</p>
                  </div>
                </div>
                <div className="flex items-start gap-5">
                  <div className="p-3 bg-surface rounded-lg shrink-0">
                    <Clock className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-bold text-primary text-lg mb-1">Hours</h4>
                    <p className="text-on-surface-variant text-sm flex flex-col gap-1 mt-2">
                      <span className="flex justify-between w-48"><span className="font-medium">Mon - Fri:</span> <span>6:00 AM - 8:00 PM</span></span>
                      <span className="flex justify-between w-48"><span className="font-medium">Sat - Sun:</span> <span>7:00 AM - 6:00 PM</span></span>
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-5">
                  <div className="p-3 bg-surface rounded-lg shrink-0">
                    <Phone className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-bold text-primary text-lg mb-1">Contact</h4>
                    <p className="text-on-surface-variant text-sm">hello@athleatscafe.com<br/>(555) 123-4567</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="aspect-square md:aspect-[4/3] rounded-3xl bg-surface-container-highest overflow-hidden relative shadow-lg group">
              <div className="absolute inset-0 bg-outline-variant/20 flex flex-col items-center justify-center text-primary/50 group-hover:bg-outline-variant/30 transition-colors z-10">
                <MapPin className="w-16 h-16 mb-4 opacity-50 transition-transform group-hover:scale-110" />
                <span className="font-bold uppercase tracking-widest text-sm bg-surface/80 backdrop-blur-md px-6 py-3 rounded-full shadow-lg">View Interactive Map</span>
              </div>
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AOSwA2OqMksQ6x2QjA7_vN5vK_k3_zT7QG5wM1_tV_sH0kUjXq3p5U8zM9V2xQ8ZqL6K_P_D8m4XvD6QvM5Y5L_P4H9A7QyT_QvK_R4U9V_Q5P4Z_V_L1K_R8x1M3T_L2K3O_L2H5Z_V" 
                alt="Cafe Location Map" 
                className="w-full h-full object-cover opacity-80 mix-blend-overlay group-hover:scale-105 transition-transform duration-1000"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-32 bg-primary text-on-primary text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-secondary opacity-20 blur-[120px] -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary opacity-10 blur-[120px] translate-y-1/2 -translate-x-1/2" />
          
          <div className="max-w-4xl mx-auto px-6 relative z-10">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-6xl md:text-8xl font-black tracking-tighter mb-10 uppercase leading-[0.85]"
            >
              Ready to upgrade <br/> your fuel?
            </motion.h2>
            <p className="text-xl md:text-2xl mb-16 opacity-80 leading-relaxed max-w-2xl mx-auto">
              Join the thousands of local athletes who trust Athleats for their daily performance needs. Order online for pickup or delivery.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <button 
                onClick={() => setIsOrderModalOpen(true)}
                className="bg-on-primary text-primary px-12 py-6 rounded-md font-black text-xl uppercase tracking-widest hover:scale-105 transition-transform shadow-2xl shadow-black/20"
              >
                Order Now
              </button>
              <button 
                onClick={() => document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' })}
                className="border-2 border-on-primary text-on-primary px-12 py-6 rounded-md font-black text-xl uppercase tracking-widest hover:bg-on-primary hover:text-primary transition-all"
              >
                View Menu
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-surface-container-low border-t border-outline-variant/20">
        <div className="max-w-7xl mx-auto px-6 py-20">
          <div className="flex flex-col md:flex-row justify-between items-start gap-16 mb-20">
            <div className="max-w-sm">
              <div className="text-3xl font-black tracking-tighter text-primary mb-6">
                Athleats Cafe
              </div>
              <p className="text-on-surface-variant leading-relaxed">
                Artisanal craftsmanship for performance nutrition. We believe that what you put in your body determines what you get out of it.
              </p>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-3 gap-12 md:gap-24">
              <div>
                <h5 className="font-black uppercase tracking-widest text-xs text-primary mb-6">Explore</h5>
                <ul className="space-y-4">
                  {['Menu', 'Roastery', 'Community', 'Location'].map(item => (
                    <li key={item}>
                      <a href="#" className="text-on-surface-variant hover:text-primary transition-colors text-sm font-medium">{item}</a>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h5 className="font-black uppercase tracking-widest text-xs text-primary mb-6">Company</h5>
                <ul className="space-y-4">
                  {['Our Story', 'Careers', 'Contact', 'Press'].map(item => (
                    <li key={item}>
                      <a href="#" className="text-on-surface-variant hover:text-primary transition-colors text-sm font-medium">{item}</a>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="col-span-2 md:col-span-1">
                <h5 className="font-black uppercase tracking-widest text-xs text-primary mb-6">Follow Us</h5>
                <div className="flex gap-4">
                  {[1, 2, 3, 4].map(i => (
                    <div key={i} className="w-10 h-10 rounded-full bg-primary/5 hover:bg-primary hover:text-on-primary transition-all flex items-center justify-center cursor-pointer">
                      <ChevronRight className="w-4 h-4" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="pt-10 border-t border-outline-variant/20 flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-on-surface-variant text-sm">
              © 2024 Athleats Cafe. All rights reserved.
            </p>
            <div className="flex gap-8">
              <a href="#privacy" onClick={(e) => { e.preventDefault(); showToast("Privacy Policy view opened."); }} className="text-on-surface-variant hover:text-primary text-xs font-bold uppercase tracking-widest transition-colors">Privacy Policy</a>
              <a href="#terms" onClick={(e) => { e.preventDefault(); showToast("Terms of Service view opened."); }} className="text-on-surface-variant hover:text-primary text-xs font-bold uppercase tracking-widest transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>

      {/* Order Modal */}
      <AnimatePresence>
        {isOrderModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOrderModalOpen(false)}
              className="absolute inset-0 bg-surface/80 backdrop-blur-md"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-2xl bg-surface rounded-3xl shadow-2xl flex flex-col max-h-[90vh] border border-outline-variant/20"
            >
              <div className="p-6 md:p-8 flex justify-between items-center border-b border-outline-variant/20 bg-surface z-10 sticky top-0">
                <h2 className="text-3xl font-black text-primary uppercase">Quick Order</h2>
                <button 
                  onClick={() => setIsOrderModalOpen(false)}
                  className="p-2 bg-surface-container-high rounded-full hover:bg-surface-container-highest transition-colors text-primary"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
              <div className="p-6 md:p-8 overflow-y-auto w-full">
                <div className="space-y-6">
                  {BOWLS.slice(0, 2).map((bowl) => (
                    <div key={bowl.id} className="flex flex-col sm:flex-row gap-6 items-start sm:items-center border border-outline-variant/30 p-4 rounded-2xl hover:border-primary/50 transition-colors cursor-pointer group">
                      <div className="w-full sm:w-24 h-40 sm:h-24 rounded-xl overflow-hidden shrink-0">
                        <img src={bowl.image} alt={bowl.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform" referrerPolicy="no-referrer" />
                      </div>
                      <div className="flex-grow">
                        <h4 className="font-black text-lg text-primary">{bowl.name}</h4>
                        <p className="text-sm text-on-surface-variant line-clamp-2 md:line-clamp-3 mb-2">{bowl.description}</p>
                        <span className="font-bold text-secondary">${bowl.price}</span>
                      </div>
                      <button 
                        onClick={(e) => { e.stopPropagation(); setIsOrderModalOpen(false); showToast(`Added ${bowl.name} to cart.`); }}
                        className="w-full sm:w-auto p-3 bg-secondary/10 rounded-xl hover:bg-secondary hover:text-white transition-colors text-secondary flex justify-center items-center shrink-0"
                      >
                        <ArrowRight className="w-5 h-5" />
                      </button>
                    </div>
                  ))}
                  
                  <div className="flex flex-col sm:flex-row gap-6 items-start sm:items-center border border-secondary/30 p-4 rounded-2xl bg-secondary/5 hover:bg-secondary/10 transition-colors cursor-pointer group">
                    <div className="w-full sm:w-24 h-32 sm:h-24 rounded-xl bg-surface-container-high flex items-center justify-center shrink-0">
                       <Activity className="w-8 h-8 text-secondary" />
                    </div>
                    <div className="flex-grow">
                      <h4 className="font-black text-lg text-primary">Pre-Workout Coffee</h4>
                      <p className="text-sm text-on-surface-variant mb-2">Double espresso over ice with a pinch of sea salt.</p>
                      <span className="font-bold text-secondary">$5</span>
                    </div>
                    <button 
                        onClick={(e) => { e.stopPropagation(); setIsOrderModalOpen(false); showToast(`Added Coffee to cart.`); }}
                        className="w-full sm:w-auto p-3 bg-secondary/10 rounded-xl hover:bg-secondary hover:text-white transition-colors text-secondary flex justify-center items-center shrink-0"
                      >
                        <ArrowRight className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Toast Notification */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="fixed bottom-8 left-1/2 -translate-x-1/2 z-[200] bg-primary text-on-primary px-6 py-4 rounded-full shadow-2xl flex items-center gap-3 border border-outline-variant/20"
          >
            <CheckCircle2 className="w-5 h-5 text-secondary" />
            <span className="font-bold text-sm tracking-wide whitespace-nowrap">{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
