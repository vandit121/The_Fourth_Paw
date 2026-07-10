import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import heroDogsRunning from '../assets/images/hero_dogs_running_1783559917604.jpg';
import indiaStateMap from '../assets/images/india_state_map_1783565310786.jpg';
import { 
  Heart, 
  ArrowRight, 
  Users, 
  Sparkles, 
  CheckCircle2, 
  TrendingUp, 
  Activity, 
  MapPin, 
  BookOpen, 
  Clock,
  Calendar,
  X,
  HeartHandshake,
  ArrowLeft,
  Star,
  Eye,
  Target
} from 'lucide-react';
import { CityImpact, TestimonialStory } from '../types';

interface PushPinProps {
  color: 'green' | 'red' | 'blue' | 'yellow';
}

function PushPin({ color }: PushPinProps) {
  const pinColors = {
    green: {
      head: 'bg-[#059669]',
      highlight: 'from-[#34d399] via-[#059669] to-[#047857]',
      base: 'bg-[#047857]',
    },
    red: {
      head: 'bg-[#e11d48]',
      highlight: 'from-[#fb7185] via-[#e11d48] to-[#be123c]',
      base: 'bg-[#9f1239]',
    },
    blue: {
      head: 'bg-[#2563eb]',
      highlight: 'from-[#60a5fa] via-[#2563eb] to-[#1d4ed8]',
      base: 'bg-[#1e3a8a]',
    },
    yellow: {
      head: 'bg-[#ca8a04]',
      highlight: 'from-[#fde047] via-[#ca8a04] to-[#854d0e]',
      base: 'bg-[#713f12]',
    }
  };

  const selected = pinColors[color] || pinColors.red;

  return (
    <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-30 select-none pointer-events-none flex flex-col items-center filter drop-shadow-[0_5px_3px_rgba(0,0,0,0.3)]">
      {/* 3D Round Pin Head with internal radial highlight */}
      <div className={`w-4 h-4 rounded-full bg-gradient-to-br ${selected.highlight} shadow-[inset_1px_1.5px_2px_rgba(255,255,255,0.7)]`} />
      
      {/* Pin Neck */}
      <div className={`w-2.5 h-1.5 ${selected.base} rounded-b-sm -mt-0.5`} />
      
      {/* Pin Base Collar */}
      <div className={`w-3.5 h-0.5 ${selected.base} opacity-90`} />
      
      {/* Shadow & Metallic Needle */}
      <div className="w-[1.5px] h-3 bg-zinc-400 border-l border-white/40" />
    </div>
  );
}

interface TheJourneyTabProps {
  key?: string;
  setTab: (tab: string) => void;
}

export default function TheJourneyTab({ setTab }: TheJourneyTabProps) {
  const [hoveredChapter, setHoveredChapter] = useState<string | null>(null);
  const [testimonialIndex, setTestimonialIndex] = useState(0);

  interface ActiveChapter {
    id: string;
    name: string;
    status: string;
    leftPercent: number;
    topPercent: number;
    isActive: boolean;
  }

  const chapters: ActiveChapter[] = [
    { id: 'indore', name: 'Indore', status: 'Active Student Chapter', leftPercent: 34, topPercent: 49, isActive: true },
    { id: 'khandwa', name: 'Khandwa', status: 'Active Student Chapter', leftPercent: 38, topPercent: 52, isActive: true },
    { id: 'mumbai', name: 'Mumbai', status: 'Active Student Chapter', leftPercent: 24, topPercent: 59, isActive: true },
    { id: 'bangalore', name: 'Bangalore', status: 'Active Student Chapter', leftPercent: 34, topPercent: 76, isActive: true },
    // Future expansion chapters
    { id: 'delhi', name: 'Delhi', status: 'Upcoming Chapter', leftPercent: 39, topPercent: 28, isActive: false },
    { id: 'pune', name: 'Pune', status: 'Upcoming Chapter', leftPercent: 27, topPercent: 62, isActive: false },
    { id: 'hyderabad', name: 'Hyderabad', status: 'Upcoming Chapter', leftPercent: 41, topPercent: 67, isActive: false },
    { id: 'chennai', name: 'Chennai', status: 'Upcoming Chapter', leftPercent: 45, topPercent: 81, isActive: false },
    { id: 'ahmedabad', name: 'Ahmedabad', status: 'Upcoming Chapter', leftPercent: 18, topPercent: 46, isActive: false },
    { id: 'jaipur', name: 'Jaipur', status: 'Upcoming Chapter', leftPercent: 28, topPercent: 35, isActive: false },
  ];

  const testimonials: TestimonialStory[] = [
    {
      id: 'ananya',
      name: 'Ananya R.',
      college: "St. Xavier's College",
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDfOOyhapYew_LcAEEl0a-GJpLVOCTobML4UK2TILPrleHWb15lCN9Jhwq5w0u_pOLdQkUZ6raoBC4J5ZvdnPJf0zLnsWsh_z_8ioYg8MGiGtRdvpRFDgdFqnIUJZHB2pJzRFyptwls5liJpQRpFE0BqBRi83EEzh_QayEWOllssUvXD8ek-WFq9kpgwkU_4zt5l_JmFSsf9nAo3Txm8HQSQdzMCvOvGEDbvsBXwTBBJMFB6ZAlEqXv',
      rating: 5,
      content: '"Joining the Sunday Drive in Mumbai changed my perspective completely. Seeing 50+ students come together for our neighborhood dogs was truly moving. We are not just feeding them; we are building a supportive community of care."'
    },
    {
      id: 'kabir',
      name: 'Kabir D.',
      college: 'IIT Bangalore',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDNXGSBRNq2vNY9uFYNAYN-722qqVqaaUQpaDNDPiyNeVGddrsKHHGo2RcBu3qjprinUdcj3Ig2wYuBmov6YLrqPFKQjEfodEiztl6LWS74THRbEbBFE4bjMjwNKxNVTurx-8OeI_lNy0o0dOhywVkKTHDccEwTkd4h2kFOG2z9zI-Lld5eBbp-MkvmY6TeqBYLeP3MryyFRZfKLUWVG0XC0eQjmxGx4YYRLeOIklFksmFk6mI0sl-o',
      rating: 5,
      content: '"Gathering with other students every Sunday has been incredible. Knowing we can make such a difference in our neighborhood keeps our spirits high. It is so rewarding to see a shy dog run up to us with a wagging tail every single weekend."'
    },
    {
      id: 'ishani',
      name: 'Ishani K.',
      college: 'Calcutta University',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCO_UTiWbtW5ngSSF0n9RAdUTM4apx7ra1JC9qpTnshGJhccrzUxijiCQlyvotzdmCxrwbcDSbglUMpREZ03xVqYInJlpYv_mTjDu_UTNozGROX3Ag_iEsLwwKhCnMeynkJ73mzO9DseNz0otuSrfYp35u7OO1ttHIlQfFnHG-uJLLVsOSINlCCqdZOc3HEEIjEIyHsWY6-RlNnIiSCNxem10UbgRIVk-heZMI2p5FM9bV5s24Bjjuu',
      rating: 5,
      content: '"We started with just 5 volunteers in our college campus, and now we coordinate over 500+ students across Kolkata. The Fourth Paw gave us the courage and community to turn our love for dogs into weekly Sunday drives across the city."'
    }
  ];

  const handleNextTestimonial = () => {
    setTestimonialIndex((testimonialIndex + 1) % testimonials.length);
  };

  const handlePrevTestimonial = () => {
    setTestimonialIndex((testimonialIndex - 1 + testimonials.length) % testimonials.length);
  };

  const stats = [
    { value: '20+', label: 'Meals Served', icon: Heart, color: 'text-primary bg-primary/10' },
    { value: '40+', label: 'Student Leaders', icon: Users, color: 'text-tertiary bg-tertiary/10' },
    { value: '4', label: 'Cities Impacted', icon: MapPin, color: 'text-amber-700 bg-amber-100' }
  ];

  const actionSegments = [
    {
      title: 'Daily Feeding',
      desc: 'Coordinated feeding routes across our 4 active cities, ensuring no belly is empty.',
      capacity: '85%',
      capacityNum: 85,
      color: 'bg-primary',
      iconColor: 'bg-primary-fixed text-primary',
      delay: 0.1
    },
    {
      title: 'Rescue Ops',
      desc: 'Quick-response teams for accidents and severe medical emergencies.',
      capacity: '60%',
      capacityNum: 60,
      color: 'bg-tertiary',
      iconColor: 'bg-tertiary-fixed text-tertiary',
      delay: 0.2
    },
    {
      title: 'Sterilization',
      desc: 'Controlling the population through humane ABC programs and vaccination.',
      capacity: '45%',
      capacityNum: 45,
      color: 'bg-secondary',
      iconColor: 'bg-secondary-container text-secondary',
      delay: 0.3
    },
    {
      title: 'Awareness',
      desc: 'Changing the street dog narrative through campus workshops and campaigns.',
      capacity: '95%',
      capacityNum: 95,
      color: 'bg-amber-600',
      iconColor: 'bg-amber-100 text-amber-700',
      delay: 0.4
    }
  ];

  const timelineSteps = [
    { num: '01', title: 'Find a Chapter', desc: 'Locate our active presence in your college or city area.' },
    { num: '02', title: 'Bootcamp Training', desc: 'Learn safety protocols, basic first aid, and feeding logistics.' },
    { num: '03', title: 'Deploy to Field', desc: 'Take charge of a specific route or rescue zone under guidance.' },
    { num: '04', title: 'Lead a Chapter', desc: 'Ascend to a leadership role and manage local volunteers & supply chain.' }
  ];

  const instagramPosts = [
    {
      url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCdm7yhtZTCemJauAQC5bXt5pldy-rjT2cr0riVc8hjFXa5-bUE80lFvq0WYKkLZQLx2Ym-tA4nM_XXMzd_pNs2q8Xmjo4SdtaFKMnNMahVa-ESbGz7NQmicZVGW448mNTj9_Eam3Rs077rhh1sFYbxbziwz8TYPfnrOIIZui3tUJ2G1odVj2aZj7valKsMzSapDHLeBhTzQOmvUxgvWs2I5RJQGxk9IcQiKY5l-RNCZmptPQ92V1n8',
      alt: 'Student volunteer feeding dog',
      tags: '#DailyFeeding #MumbaiDrive',
      likes: '2.4k'
    },
    {
      url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAzfDukSnfmDsamULVdod_aZR5xXIBGaZbf42hlKlJcnTCf8E-tiDvF6lTgrWqOoKorLmhJVYaD42ppfPPCtt1E1s09AhgC4s1rvQOvXh7vZlCYei1N6Ij9VNN6NiciRtrfWpeS76vp69HqouUbkwq6hR5PbRP7-t39vCVW1uYpON9WppkW8yTjucrgTyLKMXPOrAkdBhJR6IEn9nuVs2USNjDNa31MlqwXUuezGX78YoHBezh6Lcev',
      alt: 'Student volunteers smiling together',
      tags: '#TeamTheFourthPaw #StudentWelfare',
      likes: '1.9k'
    },
    {
      url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAqgmyGMSNmtDcstg_hr5cZyavbbBedEViR4CDsLThNxothMabUYjEozvsD5P_zUlH5zoVipQDusJP-f2IRml0FMc6CdacsXXVKZlfuYpWFzQKnb6ledLxklTMZZc6P7xJIfzH9sd5Sg03HTaOSrYhyuC3uDdrLr_Kdt1EvNT-jAzTXouhdjSQL6e8uU3C09ygTbInuFOjgFpd55mQS0jYYGc5GTiGV_82M-G2nF8JIckElZq_T0EjU',
      alt: 'Welfare supplies layout',
      tags: '#RescuePreparedness #Logistics',
      likes: '1.2k'
    },
    {
      url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBYzBjHAdx29fGUBFLmWN_H1n3LIsIFv5WtMmKatzdCCeEIN5qIv-JbLWkRzuC-jG7CRbvBpfa9cV2-GGyCVr4f0n9l4wdUvxjK6K-N5GXrAaYY0MHrAshRY2MD2OBvGpSBWg0G0bGpSOw37bqfAe6PbSPnu-vShw6_4LcmL0SKutfMF39vw123Eo03J_l9GQTZcBme3goINwasTcbNJsb36qDyn-j1NKX7ZnkACB0as-S--jlKaJvW',
      alt: 'Sunday Drive bicycles lined up',
      tags: '#SundayDrive #DawnPatrol',
      likes: '3.1k'
    },
    {
      url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBtI0hfeyAWEOa1QaIrSFWKNYwrRxleGbZfNCj6IPeczHhJdepOw9YT7P__kmmyy3Y7USWofNFE47WxPHTLivTPW2OAM7k4XB06vOfvMdKXell79Zx_NTE3OIheg_97HFzYkiO5EtsXAQY1GADc_V0cTiIx57M8uLIvg2h8DPhvRTKDHbS6KSHc9bewGMptlZWNxK6TYTyyGLTN5fZ3LDDfrX9yycBEOGYN1HyjMUqG9rEjcuLRGOlP',
      alt: 'Elderly man smiling and petting rescue dog',
      tags: '#GenerationsOfCompassion',
      likes: '4.2k'
    },
    {
      url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDlgZA714NGPo5j70Zyb2OUyQf8-WrAOLjwPndpwfZih1jIh_483stL1pYDaCj-k9oMYVflRJsRsV9Uq7u8FCRScQcHAXLKmnmVN98BenERQFTmSWwm7ue_Ds8zpjqmwH0EeA4LjrWGSiv2JsWv9DzSvZ3zVs5s8tFDpmJWyiR4AqzP48NKF7cOpR9CWExw2zJu-b_wnBgQOZ6CvwVw4G0-eSoi_SeDOw5JmTPWMokTq_l1vR-Bcjrf',
      alt: 'Stray dog paw in volunteer hand',
      tags: '#TrustFirst #MutualRescue',
      likes: '5.0k'
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="space-y-0"
    >
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-on-surface text-white pt-20">
        
        {/* Background Image Parallax */}
        <div className="absolute inset-0 z-0">
          <img 
            src={heroDogsRunning}
            alt="Diverse pack of happy stray dogs running in shelter corridor with a volunteer smiling in the background"
            className="w-full h-full object-cover opacity-65 scale-105"
            referrerPolicy="no-referrer"
          />
          {/* Gradients */}
          <div className="absolute inset-0 bg-gradient-to-r from-on-surface/90 via-on-surface/50 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-on-surface via-transparent to-transparent" />
        </div>

        {/* Content Container */}
        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 flex flex-col justify-center">
          <div className="max-w-3xl space-y-8">
            
            {/* Removed badge */}

            <motion.h1 
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="font-serif italic text-5xl md:text-7xl font-medium tracking-tight leading-[1.1] text-white"
            >
              Every Tail <br />
              Deserves a <span className="text-primary-container font-medium">Tomorrow</span>.
            </motion.h1>

            <motion.p 
              initial={{ y: 35, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="font-sans text-sm md:text-base text-white/95 leading-relaxed max-w-xl font-light"
            >
              Every bowl shared, every rescue made, and every Sunday volunteered brings a stray dog one step closer to a safer, happier tomorrow. Join a community of students turning compassion into action—one wagging tail at a time.
            </motion.p>

            <motion.div 
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="flex flex-wrap gap-4 pt-4"
            >
              <button 
                onClick={() => setTab('join')}
                className="bg-primary hover:bg-primary-container text-white px-8 py-4 rounded-full font-headline text-sm font-bold shadow-lg shadow-primary/20 hover:scale-105 transition-all flex items-center gap-2 cursor-pointer"
              >
                <span>Become a Volunteer</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              
              <button 
                onClick={() => {
                  const el = document.getElementById('why-we-exist');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                className="bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/30 text-white px-8 py-4 rounded-full font-headline text-sm font-bold transition-all cursor-pointer"
              >
                Our Mission
              </button>
            </motion.div>

          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 text-white/40 animate-bounce cursor-pointer" onClick={() => {
          const el = document.getElementById('stats');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }}>
          <span className="font-sans text-[10px] uppercase tracking-[0.25em] font-semibold">Scroll to Explore</span>
          <ArrowRight className="w-4 h-4 rotate-90" />
        </div>

      </section>



      {/* Quick Stats Section */}
      <section id="stats" className="relative z-20 -mt-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-surface-container-lowest grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-outline-variant/20 shadow-2xl rounded-[2.5rem] overflow-hidden border border-primary/5">
          {stats.map((stat, i) => (
            <div key={i} className="p-8 md:p-10 flex flex-col items-center text-center space-y-2">
              <div className={`p-3 rounded-2xl ${stat.color} mb-2`}>
                <stat.icon className="w-6 h-6" />
              </div>
              <span className="font-headline text-4xl lg:text-5xl font-extrabold text-primary">
                {stat.value}
              </span>
              <span className="font-headline text-xs font-bold text-on-surface-variant uppercase tracking-widest">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </section>



      {/* Why We Exist / Our Purpose */}
      <section id="why-we-exist" className="py-24 bg-surface border-t border-outline-variant/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary-fixed/25 text-on-primary-fixed-variant font-headline text-xs font-bold uppercase tracking-widest">
              Our Purpose
            </span>
            <h2 className="font-serif italic text-3xl md:text-5xl font-medium tracking-tight text-on-surface leading-tight">
              Driven by <span className="text-primary font-serif not-italic">Love</span>, Guided by <span className="text-tertiary underline decoration-tertiary/20 underline-offset-8">Compassion</span>
            </h2>
            <p className="font-sans text-sm md:text-base text-on-surface-variant leading-relaxed">
              We are a dedicated, student-led movement making our local streets a gentler place for stray dogs. No complex tracking or operational grids—just students showing up every Sunday to offer a bowl of food, fresh water, and human warmth.
            </p>
          </div>

          {/* 4 Cards Grid - Styled as Realistic Post-it Sticky Notes with Pushpins */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 pt-8">
            
            {/* Vision Card (Pink Post-it with Green Pin) */}
            <motion.div
              initial={{ opacity: 0, y: 30, rotate: -1.5 }}
              whileInView={{ opacity: 1, y: 0, rotate: -1.5 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1, duration: 0.5 }}
              whileHover={{ y: -8, rotate: 0.5, scale: 1.03, transition: { duration: 0.2 } }}
              className="relative bg-[#ffe4e6] text-rose-950 p-8 pb-10 min-h-[280px] rounded-sm shadow-[4px_12px_24px_rgba(0,0,0,0.07)] hover:shadow-[12px_24px_36px_rgba(136,19,55,0.12)] border border-rose-200/40 transition-all flex flex-col justify-between overflow-visible group"
            >
              <PushPin color="green" />
              <div className="space-y-4">
                <div className="flex items-center gap-2 border-b border-rose-200/55 pb-3">
                  <div className="w-8 h-8 rounded-lg bg-rose-200/50 text-[#881337] flex items-center justify-center shrink-0">
                    <Eye className="w-4 h-4 stroke-[2.5]" />
                  </div>
                  <h3 className="font-serif italic font-extrabold text-xl tracking-tight text-[#881337]">Vision</h3>
                </div>
                <p className="font-sans text-sm md:text-base leading-relaxed text-rose-950 font-medium opacity-90">
                  A future where every stray dog is cared for with compassion, dignity, and hope.
                </p>
              </div>
              <div className="absolute bottom-0 right-0 w-8 h-8 bg-gradient-to-br from-transparent to-rose-300/30 pointer-events-none rounded-br-sm shadow-[inset_-3px_-3px_5px_rgba(0,0,0,0.02)]" />
            </motion.div>

            {/* Mission Card (Blue Post-it with Red Pin) */}
            <motion.div
              initial={{ opacity: 0, y: 30, rotate: 1.8 }}
              whileInView={{ opacity: 1, y: 0, rotate: 1.8 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.5 }}
              whileHover={{ y: -8, rotate: -0.5, scale: 1.03, transition: { duration: 0.2 } }}
              className="relative bg-[#e0f2fe] text-sky-950 p-8 pb-10 min-h-[280px] rounded-sm shadow-[4px_12px_24px_rgba(0,0,0,0.07)] hover:shadow-[12px_24px_36px_rgba(12,74,110,0.12)] border border-sky-200/40 transition-all flex flex-col justify-between overflow-visible group"
            >
              <PushPin color="red" />
              <div className="space-y-4">
                <div className="flex items-center gap-2 border-b border-sky-200/55 pb-3">
                  <div className="w-8 h-8 rounded-lg bg-sky-200/50 text-[#0c4a6e] flex items-center justify-center shrink-0">
                    <HeartHandshake className="w-4 h-4 stroke-[2.5]" />
                  </div>
                  <h3 className="font-serif italic font-extrabold text-xl tracking-tight text-[#0c4a6e]">Mission</h3>
                </div>
                <p className="font-sans text-sm md:text-base leading-relaxed text-sky-950 font-medium opacity-90">
                  Unite students through weekly volunteering to feed stray dogs, refill water bowls, provide care, and spread kindness in local communities.
                </p>
              </div>
              <div className="absolute bottom-0 right-0 w-8 h-8 bg-gradient-to-br from-transparent to-sky-300/30 pointer-events-none rounded-br-sm shadow-[inset_-3px_-3px_5px_rgba(0,0,0,0.02)]" />
            </motion.div>

            {/* Values Card (Yellow Post-it with Blue Pin) */}
            <motion.div
              initial={{ opacity: 0, y: 30, rotate: -2.2 }}
              whileInView={{ opacity: 1, y: 0, rotate: -2.2 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.5 }}
              whileHover={{ y: -8, rotate: 1.0, scale: 1.03, transition: { duration: 0.2 } }}
              className="relative bg-[#fef9c3] text-amber-950 p-8 pb-10 min-h-[280px] rounded-sm shadow-[4px_12px_24px_rgba(0,0,0,0.07)] hover:shadow-[12px_24px_36px_rgba(113,63,18,0.12)] border border-yellow-200/40 transition-all flex flex-col justify-between overflow-visible group"
            >
              <PushPin color="blue" />
              <div className="space-y-4">
                <div className="flex items-center gap-2 border-b border-yellow-300/40 pb-3">
                  <div className="w-8 h-8 rounded-lg bg-yellow-200/70 text-[#713f12] flex items-center justify-center shrink-0">
                    <Heart className="w-4 h-4 stroke-[2.5]" />
                  </div>
                  <h3 className="font-serif italic font-extrabold text-xl tracking-tight text-[#713f12]">Values</h3>
                </div>
                <p className="font-sans text-sm md:text-base leading-relaxed text-amber-950 font-medium opacity-90">
                  Compassion First • Community • Consistency • Every Life Matters.
                </p>
              </div>
              <div className="absolute bottom-0 right-0 w-8 h-8 bg-gradient-to-br from-transparent to-yellow-300/30 pointer-events-none rounded-br-sm shadow-[inset_-3px_-3px_5px_rgba(0,0,0,0.02)]" />
            </motion.div>

            {/* Goal Card (Green Post-it with Pink/Yellow Pin) */}
            <motion.div
              initial={{ opacity: 0, y: 30, rotate: 1.2 }}
              whileInView={{ opacity: 1, y: 0, rotate: 1.2 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.5 }}
              whileHover={{ y: -8, rotate: -1.0, scale: 1.03, transition: { duration: 0.2 } }}
              className="relative bg-[#d1fae5] text-emerald-950 p-8 pb-10 min-h-[280px] rounded-sm shadow-[4px_12px_24px_rgba(0,0,0,0.07)] hover:shadow-[12px_24px_36px_rgba(6,78,59,0.12)] border border-emerald-200/40 transition-all flex flex-col justify-between overflow-visible group"
            >
              <PushPin color="yellow" />
              <div className="space-y-4">
                <div className="flex items-center gap-2 border-b border-emerald-200/55 pb-3">
                  <div className="w-8 h-8 rounded-lg bg-emerald-200/50 text-[#064e3b] flex items-center justify-center shrink-0">
                    <Target className="w-4 h-4 stroke-[2.5]" />
                  </div>
                  <h3 className="font-serif italic font-extrabold text-xl tracking-tight text-[#064e3b]">Goal</h3>
                </div>
                <p className="font-sans text-sm md:text-base leading-relaxed text-emerald-950 font-medium opacity-90">
                  Build a nationwide student community that ensures no stray dog is forgotten while inspiring young people to create meaningful change through simple acts of kindness.
                </p>
              </div>
              <div className="absolute bottom-0 right-0 w-8 h-8 bg-gradient-to-br from-transparent to-emerald-300/30 pointer-events-none rounded-br-sm shadow-[inset_-3px_-3px_5px_rgba(0,0,0,0.02)]" />
            </motion.div>

          </div>

        </div>
      </section>

      {/* Our Presence (Growing Across India) Section */}
      <section className="py-24 bg-[#fdfbf7] border-y border-outline-variant/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6 mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-orange-100 text-orange-800 font-headline text-xs font-bold uppercase tracking-widest">
            Our Presence
          </span>
          <h2 className="font-headline text-3xl md:text-5xl font-extrabold tracking-tight text-on-surface">
            Growing Across <span className="text-primary italic font-medium">India</span>
          </h2>
          <p className="max-w-2xl mx-auto text-on-surface-variant font-sans text-sm md:text-base leading-relaxed">
            What began as a small act of kindness is steadily growing into a community of students making a difference across India. Every new city represents another group of volunteers choosing compassion.
          </p>
        </div>

        {/* Map Interactive Stage */}
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mb-16 flex justify-center">
          <div className="relative aspect-[3/4] w-full max-w-md rounded-[2.5rem] overflow-hidden shadow-2xl border border-primary/10 bg-white p-4">
            
            {/* India Vector Topography Map Background */}
            <div className="absolute inset-0 z-0 select-none">
              <img 
                src={indiaStateMap}
                alt="India minimally styled map"
                className="w-full h-full object-cover select-none pointer-events-none"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Pins on the Map */}
            {chapters.map((chapter) => {
              if (!chapter.isActive) return null;
              const isHovered = hoveredChapter === chapter.id;
              return (
                <div
                  key={chapter.id}
                  className="absolute z-10 transition-transform duration-300"
                  style={{
                    left: `${chapter.leftPercent}%`,
                    top: `${chapter.topPercent}%`,
                  }}
                  onMouseEnter={() => setHoveredChapter(chapter.id)}
                  onMouseLeave={() => setHoveredChapter(null)}
                >
                  <div className="relative flex items-center justify-center -translate-x-1/2 -translate-y-1/2">
                    
                    {/* Pulsing ring */}
                    <span className="absolute inline-flex h-8 w-8 rounded-full bg-orange-500/25 animate-ping" />
                    
                    {/* Central orange pin dot */}
                    <button
                      type="button"
                      aria-label={`Chapter ${chapter.name}`}
                      className="relative w-4 h-4 bg-orange-500 rounded-full border border-white shadow-md cursor-pointer hover:bg-orange-600 hover:scale-110 active:scale-95 transition-all duration-300 focus:outline-none"
                    />

                    {/* Permanent clean small label under the pin */}
                    <span className="absolute top-5 font-headline text-[10px] font-bold uppercase tracking-wider bg-[#fffdfa]/95 px-2 py-0.5 rounded-full shadow-sm text-orange-950 border border-orange-100 whitespace-nowrap">
                      {chapter.name}
                    </span>

                    {/* Hover Floating Card */}
                    <AnimatePresence>
                      {isHovered && (
                        <motion.div
                          initial={{ opacity: 0, y: 10, x: '-50%' }}
                          animate={{ opacity: 1, y: 0, x: '-50%' }}
                          exit={{ opacity: 0, y: 10, x: '-50%' }}
                          transition={{ duration: 0.2 }}
                          className="absolute bottom-8 left-1/2 z-30 pointer-events-none"
                        >
                          <div className="bg-[#fffdfa] border border-orange-200/50 px-4 py-2.5 rounded-2xl shadow-xl shadow-orange-950/5 text-center min-w-[160px] whitespace-nowrap">
                            <h4 className="font-serif italic font-semibold text-sm text-orange-900 leading-tight">
                              {chapter.name}
                            </h4>
                            <p className="font-sans text-[10px] font-bold text-orange-700/80 uppercase tracking-widest mt-0.5">
                              {chapter.status}
                            </p>
                            {/* Decorative arrow */}
                            <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-[#fffdfa]" />
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>

                  </div>
                </div>
              );
            })}

          </div>
        </div>

        {/* Bottom Sincere Slogan Text */}
        <div className="text-center max-w-xl mx-auto px-4">
          <p className="font-sans text-xs md:text-sm text-on-surface-variant font-medium leading-relaxed italic bg-orange-50/40 border border-orange-100/50 py-3.5 px-6 rounded-2xl">
            "Every pin on this map represents students who chose kindness over indifference. And we're only getting started."
          </p>
        </div>
      </section>

      {/* Stories of Change Carousel Panel */}
      <section className="py-24 bg-surface overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="space-y-1">
              <span className="font-headline text-xs font-bold text-tertiary uppercase tracking-widest">TESTIMONIALS</span>
              <h2 className="font-headline text-3xl font-extrabold text-on-surface">Stories of Change</h2>
            </div>

            {/* Slide Arrow Controls */}
            <div className="flex gap-3">
              <button
                onClick={handlePrevTestimonial}
                className="w-12 h-12 rounded-full bg-white border border-outline-variant/30 text-on-surface hover:bg-surface-container flex items-center justify-center transition-all cursor-pointer active:scale-90"
                aria-label="Previous Testimonial"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
              <button
                onClick={handleNextTestimonial}
                className="w-12 h-12 rounded-full bg-white border border-outline-variant/30 text-on-surface hover:bg-surface-container flex items-center justify-center transition-all cursor-pointer active:scale-90"
                aria-label="Next Testimonial"
              >
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Carousel slide transition stage */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((test, i) => {
              const isCenter = testimonialIndex === i;
              return (
                <div 
                  key={test.id} 
                  className={`bg-white rounded-[2.5rem] p-8 border border-primary/5 shadow-sm transition-all duration-500 flex flex-col justify-between ${
                    isCenter 
                      ? 'ring-2 ring-primary scale-[1.02] shadow-2xl z-10' 
                      : 'opacity-70 scale-98 hover:opacity-100'
                  }`}
                >
                  <div className="space-y-6">
                    {/* Portrait & identity */}
                    <div className="flex items-center gap-4">
                      <div className="w-14 h-14 rounded-2xl overflow-hidden shadow-inner shrink-0 border border-primary/10">
                        <img 
                          src={test.image} 
                          alt={test.name}
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                      <div>
                        <h4 className="font-headline font-bold text-base text-on-surface leading-none">{test.name}</h4>
                        <p className="font-sans text-[11px] text-on-surface-variant mt-1">{test.college}</p>
                      </div>
                    </div>

                    {/* Rating star panel */}
                    <div className="flex gap-1">
                      {[...Array(test.rating)].map((_, starIdx) => (
                        <Star key={starIdx} className="w-4 h-4 fill-primary text-primary" />
                      ))}
                    </div>

                    <p className="font-sans text-xs md:text-sm text-on-surface-variant italic leading-relaxed">
                      {test.content}
                    </p>
                  </div>

                  {isCenter && (
                    <div className="mt-4 pt-4 border-t border-primary/5 text-right">
                      <span className="font-headline text-[9px] font-bold uppercase tracking-wider text-primary">
                        Verified Active Chapter Leader
                      </span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Volunteer Benefits Block */}
      <section className="py-24 bg-surface-container">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-inverse-surface text-white rounded-[2.5rem] p-8 md:p-16 overflow-hidden relative group border border-white/5 shadow-2xl">
            
            {/* Background Decorative Graphic */}
            <div className="absolute top-0 right-0 w-1/2 h-full opacity-15 pointer-events-none transition-transform duration-700 group-hover:scale-105 hidden lg:block">
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDj1mJZJs1-HCuvr-v1GMeOvbi_h1wC2Utf9sbCltdn2nDvkGjLXEHWXNOpVt7Y6PWrOvTMQSxIWO_EPxmiydViEkpJUCjKHe8AaCx8eAFacaZWgIhvvP-cQfh6zbKAnYMs_2nhWagiTtbpMZ7Yr1AM748d4pFz0Xdri1duEED_qcpdDu2SdWNN-R4SObsdcqEzGQaRStG-kNhwILi77LRpEwlDg_6SOfkaHxwdCoMbzGefseW5jrib"
                alt="Close-up of rescue dog"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            <div className="relative z-10 max-w-2xl space-y-8">
              <span className="bg-tertiary text-on-tertiary px-4 py-1.5 rounded-full font-headline text-[10px] font-bold uppercase tracking-widest inline-block">
                Our Movement
              </span>
              <h2 className="font-headline text-3xl md:text-5xl font-extrabold text-white leading-tight">
                Be the voice for those <br />
                <span className="text-primary-fixed-dim">who can't ask for help.</span>
              </h2>
              <p className="font-sans text-sm md:text-base text-white/80 leading-relaxed">
                As our student network grows, we need kind, dedicated student coordinators to help organize local Sunday feeding drives, manage food distribution, and welcome new volunteers. It is an opportunity to lead with compassion and make a direct on-ground impact.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="p-4 rounded-2xl bg-white/5 border border-white/10 flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-primary-fixed-dim shrink-0" />
                  <span className="font-headline text-xs font-bold text-white">Official Certificates</span>
                </div>
                <div className="p-4 rounded-2xl bg-white/5 border border-white/10 flex items-center gap-3">
                  <Users className="w-5 h-5 text-primary-fixed-dim shrink-0" />
                  <span className="font-headline text-xs font-bold text-white">Welcoming Community</span>
                </div>
                <div className="p-4 rounded-2xl bg-white/5 border border-white/10 flex items-center gap-3">
                  <TrendingUp className="w-5 h-5 text-primary-fixed-dim shrink-0" />
                  <span className="font-headline text-xs font-bold text-white">Real Impact</span>
                </div>
                <div className="p-4 rounded-2xl bg-white/5 border border-white/10 flex items-center gap-3">
                  <Target className="w-5 h-5 text-primary-fixed-dim shrink-0" />
                  <span className="font-headline text-xs font-bold text-white">Leadership Opportunities</span>
                </div>
              </div>

              <button 
                onClick={() => setTab('leadership')}
                className="bg-white hover:bg-primary-fixed text-on-surface px-8 py-4 rounded-full font-headline text-sm font-bold hover:scale-105 transition-all cursor-pointer"
              >
                View Volunteer Benefits
              </button>
            </div>

          </div>
        </div>
      </section>

      {/* Instagram Grid */}
      <section className="py-24 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 border-b border-primary/5 pb-8">
            <div>
              <span className="font-headline text-xs font-bold text-primary uppercase mb-2 block tracking-widest">@TheFourthPawLive</span>
              <h2 className="font-headline text-3xl font-extrabold text-on-surface">On-ground Stories</h2>
            </div>
          </div>

          <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
            {instagramPosts.map((post, i) => (
              <div key={i} className="break-inside-avoid bg-white rounded-3xl overflow-hidden border border-primary/5 shadow-sm hover:shadow-xl transition-all duration-300 group">
                <div className="relative overflow-hidden aspect-[4/3] lg:aspect-auto">
                  <img 
                    src={post.url} 
                    alt={post.alt}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="font-headline text-sm font-bold text-white">❤️ {post.likes} Likes</span>
                  </div>
                </div>
                <div className="p-5 space-y-1">
                  <p className="font-sans text-xs text-on-surface-variant">{post.tags}</p>
                  <p className="font-headline text-sm font-bold text-on-surface">{post.alt}</p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Final CTA Join section */}
      <section className="py-24 bg-primary text-on-primary">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-10">
          <h2 className="font-headline text-4xl md:text-6xl font-extrabold text-white leading-tight">
            Ready to lead the <br />change?
          </h2>
          <p className="font-sans text-sm md:text-base text-white/80 max-w-xl mx-auto leading-relaxed">
            We are active in 4 cities and constantly looking for ambitious local youth to initiate new campus chapters. Do not just watch—participate.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button 
              onClick={() => setTab('join')}
              className="bg-white text-primary hover:bg-primary-fixed px-10 py-4 rounded-full font-headline text-sm font-bold shadow-2xl hover:scale-105 transition-all cursor-pointer"
            >
              Become a Volunteer
            </button>
          </div>
        </div>
      </section>

    </motion.div>
  );
}
