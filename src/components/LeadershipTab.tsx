import { motion } from 'motion/react';
import { 
  Award, 
  Camera, 
  Users, 
  Heart, 
  Compass, 
  Sparkles,
  ArrowRight
} from 'lucide-react';

interface LeadershipTabProps {
  key?: string;
  setTab: (tab: string) => void;
}

export default function LeadershipTab({ setTab }: LeadershipTabProps) {
  const benefits = [
    {
      id: 1,
      title: 'Official Volunteer Certificates',
      desc: "Receive beautifully designed digital certificates recognizing your contribution and volunteer hours. A small token of appreciation for the kindness you've shared.",
      icon: Award,
      badge: 'Recognition'
    },
    {
      id: 2,
      title: 'Community Recognition',
      desc: 'Dedicated volunteers may be featured on our Instagram, LinkedIn, and website to celebrate their efforts and inspire more students to join the movement.',
      icon: Camera,
      badge: 'Spotlight'
    },
    {
      id: 3,
      title: 'Like-Minded Community',
      desc: 'Meet students from different colleges who share your love for animals. Build genuine friendships while making every Sunday meaningful together.',
      icon: Users,
      badge: 'Connection'
    },
    {
      id: 4,
      title: 'Real Impact',
      desc: 'Every bowl you fill, every meal you serve, every dog you comfort, and every smile you bring creates a lasting difference in a life that truly needs it.',
      icon: Heart,
      badge: 'Direct Action'
    },
    {
      id: 5,
      title: 'Leadership Opportunities',
      desc: 'As our organization grows, committed volunteers can help organize feeding drives, coordinate college chapters, manage events, and lead local teams.',
      icon: Compass,
      badge: 'Future Growth',
      footnote: 'Offered as a future opportunity as we scale together—not a guaranteed role.'
    },
    {
      id: 6,
      title: 'Memories That Stay Forever',
      desc: "Some moments can't be measured by certificates—a rescued puppy's first wag, a shy dog learning to trust again, or sharing laughter with fellow volunteers after a Sunday drive. These are the experiences you'll carry with you long after the day ends.",
      icon: Sparkles,
      badge: 'Unmeasurable'
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="pt-28 pb-20 bg-surface"
    >
      {/* Hero Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-16 space-y-6">
        <motion.span 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
          className="inline-block px-4 py-1.5 rounded-full bg-primary-fixed/25 text-on-primary-fixed-variant font-headline text-xs font-bold uppercase tracking-widest"
        >
          Join Our Student-Led Movement
        </motion.span>
        
        <motion.h1 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="font-serif italic text-4xl md:text-6xl font-medium tracking-tight text-on-surface leading-tight"
        >
          Volunteer <span className="text-primary font-serif not-italic">Benefits</span>
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="max-w-2xl mx-auto text-on-surface-variant font-sans text-sm md:text-base leading-relaxed"
        >
          Volunteering is about showing up for those who can't ask for help. Along the way, you'll become part of a community that shares your compassion and celebrates every small act of kindness.
        </motion.p>
      </section>

      {/* Benefits Cards Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, idx) => {
            const IconComponent = benefit.icon;
            return (
              <motion.div
                key={benefit.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * idx, duration: 0.4 }}
                whileHover={{ y: -6, scale: 1.01 }}
                className="bg-white/90 backdrop-blur-md border border-outline-variant/30 rounded-[2rem] p-8 shadow-sm hover:shadow-md hover:border-primary/20 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex justify-between items-center mb-6">
                    <div className="w-12 h-12 bg-primary/10 text-primary rounded-2xl flex items-center justify-center shrink-0">
                      <IconComponent className="w-5 h-5 stroke-[2]" />
                    </div>
                    <span className="px-3 py-1 bg-surface-container text-on-surface-variant rounded-full text-[10px] font-bold uppercase tracking-wider">
                      {benefit.badge}
                    </span>
                  </div>

                  <h3 className="font-headline text-lg font-bold text-on-surface mb-3">
                    {benefit.title}
                  </h3>
                  
                  <p className="font-sans text-sm text-on-surface-variant leading-relaxed">
                    {benefit.desc}
                  </p>
                </div>

                {benefit.footnote && (
                  <div className="mt-6 pt-4 border-t border-outline-variant/15">
                    <p className="font-sans text-[11px] text-on-surface-variant/70 italic leading-relaxed">
                      * {benefit.footnote}
                    </p>
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Heartwarming Quote Section */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="bg-surface-container rounded-[2.5rem] p-8 md:p-12 border border-outline-variant/20 relative overflow-hidden text-center"
        >
          {/* Decorative double quote watermark */}
          <span className="absolute -top-6 -left-4 text-9xl font-serif text-primary/5 select-none pointer-events-none font-normal">
            “
          </span>
          <span className="absolute -bottom-20 -right-4 text-9xl font-serif text-primary/5 select-none pointer-events-none font-normal">
            ”
          </span>

          <p className="font-serif italic text-lg md:text-xl text-on-surface leading-relaxed relative z-10 max-w-2xl mx-auto">
            "Every Sunday morning, we see the real difference of our efforts—not in corporate reports, but in the frantic tail wags, the cool water splashed into a dry bowl, and the shared smiles of students working side by side. This is why we show up."
          </p>
          
          <div className="mt-6">
            <p className="font-headline text-xs font-bold uppercase tracking-widest text-primary">
              The Sunday Morning Drive Team
            </p>
            <p className="font-sans text-[11px] text-on-surface-variant mt-1">
              Sophia College, IIT Bombay, &amp; Calcutta University Volunteers
            </p>
          </div>
        </motion.div>
      </section>

      {/* Hearts Call to Action */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
        <h2 className="font-serif italic text-3xl font-medium text-on-surface">
          Ready to turn compassion into action?
        </h2>
        <p className="font-sans text-sm text-on-surface-variant max-w-md mx-auto">
          We gather every weekend to feed, care, and make life a little lighter for our street companions. Your pair of hands can fill a bowl today.
        </p>
        <div className="pt-2">
          <button
            onClick={() => setTab('join')}
            className="inline-flex items-center gap-2 bg-primary hover:bg-primary-container text-white px-8 py-4 rounded-full font-headline text-sm font-bold shadow-lg shadow-primary/20 hover:scale-105 active:scale-95 transition-all cursor-pointer"
          >
            <span>Join Our Sunday Drive</span>
            <ArrowRight className="w-4 h-4 shrink-0" />
          </button>
        </div>
      </section>
    </motion.div>
  );
}
