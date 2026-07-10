import BrandWordmark from './BrandWordmark';
import BrandLogo from './BrandLogo';

interface FooterProps {
  setTab: (tab: string) => void;
}

export default function Footer({ setTab }: FooterProps) {
  return (
    <footer className="bg-surface-container-lowest dark:bg-inverse-surface border-t border-primary/5 py-16 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
          
          {/* Brand/About */}
          <div className="space-y-6">
            <div className="flex items-center gap-1.5 cursor-pointer select-none" onClick={() => setTab('journey')}>
              <div className="text-primary dark:text-primary-fixed-dim transition-transform hover:scale-105">
                <BrandLogo size={68} />
              </div>
              <BrandWordmark className="h-8 text-primary dark:text-primary-fixed-dim" />
            </div>
            <p className="font-sans text-sm text-primary dark:text-primary-fixed-dim leading-relaxed opacity-90">
              A student-led movement creating a safer, kinder world for our street companions through systematic action, rescue logistics, and youthful agency.
            </p>
          </div>

          {/* Column 1: Explore */}
          <div>
            <h4 className="font-headline text-sm font-bold tracking-widest uppercase text-primary dark:text-primary-fixed-dim mb-6">
              The Movement
            </h4>
            <ul className="space-y-4">
              <li>
                <button 
                  onClick={() => setTab('journey')} 
                  className="font-sans text-sm text-primary dark:text-primary-fixed-dim hover:opacity-80 transition-all hover:translate-x-1 text-left"
                >
                  The Journey
                </button>
              </li>
              <li>
                <button 
                  onClick={() => setTab('impact')} 
                  className="font-sans text-sm text-primary dark:text-primary-fixed-dim hover:opacity-80 transition-all hover:translate-x-1 text-left"
                >
                  Our Presence
                </button>
              </li>
              <li>
                <button 
                  onClick={() => setTab('leadership')} 
                  className="font-sans text-sm text-primary dark:text-primary-fixed-dim hover:opacity-80 transition-all hover:translate-x-1 text-left"
                >
                  Volunteer Benefits
                </button>
              </li>
            </ul>
          </div>

          {/* Column 2: Join us */}
          <div>
            <h4 className="font-headline text-sm font-bold tracking-widest uppercase text-primary dark:text-primary-fixed-dim mb-6">
              Get Involved
            </h4>
            <ul className="space-y-4">
              <li>
                <button 
                  onClick={() => setTab('join')} 
                  className="font-sans text-sm text-primary dark:text-primary-fixed-dim hover:opacity-80 transition-all hover:translate-x-1 text-left"
                >
                  Join the Movement
                </button>
              </li>
              <li>
                <button 
                  onClick={() => setTab('leadership')}
                  className="font-sans text-sm text-primary dark:text-primary-fixed-dim hover:opacity-80 transition-all hover:translate-x-1 text-left"
                >
                  Benefits Overview
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact & Founder */}
          <div className="space-y-4">
            <h4 className="font-headline text-sm font-bold tracking-widest uppercase text-primary dark:text-primary-fixed-dim mb-6">
              Contact & Founder
            </h4>
            <div className="space-y-3 font-sans text-sm text-primary dark:text-primary-fixed-dim">
              <div>
                <p className="text-xs text-primary/60 dark:text-primary-fixed-dim/60 uppercase tracking-wider font-bold">Founder</p>
                <p className="font-semibold text-base mt-0.5">Mr. Vandit Menghani</p>
              </div>
              <div className="pt-1">
                <p className="text-xs text-primary/60 dark:text-primary-fixed-dim/60 uppercase tracking-wider font-bold">Email ID</p>
                <a 
                  href="mailto:menghanivandit@gmail.com" 
                  className="hover:underline transition-all inline-block mt-0.5 text-primary/90 dark:text-primary-fixed-dim/90 font-medium"
                >
                  menghanivandit@gmail.com
                </a>
              </div>
              <div className="pt-1">
                <p className="text-xs text-primary/60 dark:text-primary-fixed-dim/60 uppercase tracking-wider font-bold">Phone Number</p>
                <a 
                  href="tel:+919340320201" 
                  className="hover:underline transition-all inline-block mt-0.5 text-primary/90 dark:text-primary-fixed-dim/90 font-medium"
                >
                  +91 9340320201
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* Divider */}
        <div className="mt-16 pt-8 border-t border-primary/5 text-center">
          <p className="font-sans text-sm text-primary dark:text-primary-fixed-dim opacity-95">
            © 2026 The Fourth Paw. A student-powered movement for our canine citizens.
          </p>
        </div>

      </div>
    </footer>
  );
}
