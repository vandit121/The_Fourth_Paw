import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Star, 
  ArrowLeft, 
  ArrowRight 
} from 'lucide-react';
import { TestimonialStory } from '../types';
import indiaStateMap from '../assets/images/india_state_map_1783565310786.jpg';

interface ImpactStatsTabProps {
  key?: string;
  setTab: (tab: string) => void;
}

export default function ImpactStatsTab({ setTab }: ImpactStatsTabProps) {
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

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-28 pb-20 space-y-20"
    >
      {/* Header Block */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
        <span className="inline-block px-4 py-1.5 rounded-full bg-orange-100 text-orange-800 font-headline text-xs font-bold uppercase tracking-widest">
          Our Presence
        </span>
        <h1 className="font-headline text-4xl md:text-6xl font-extrabold tracking-tight text-on-surface">
          Growing Across <span className="text-primary italic font-medium">India</span>
        </h1>
        <p className="max-w-2xl mx-auto text-on-surface-variant font-sans text-sm md:text-base leading-relaxed">
          What began as a small act of kindness is steadily growing into a community of students making a difference across India. Every new city represents another group of volunteers choosing compassion.
        </p>
      </section>

      {/* Map Interactive Stage */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-center">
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
      </section>

      {/* Sincere Quote block */}
      <section className="max-w-xl mx-auto px-4 text-center">
        <p className="font-sans text-xs md:text-sm text-on-surface-variant font-medium leading-relaxed italic bg-orange-50/40 border border-orange-100/50 py-3.5 px-6 rounded-2xl shadow-sm">
          "Every pin on this map represents students who chose kindness over indifference. And we're only getting started."
        </p>
      </section>

      {/* Stories of Change Carousel Panel */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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
      </section>

    </motion.div>
  );
}
