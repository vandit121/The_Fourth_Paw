import { useState, useEffect } from 'react';
import { AnimatePresence } from 'motion/react';
import Header from './components/Header';
import Footer from './components/Footer';
import ShaderCanvas from './components/ShaderCanvas';
import TheJourneyTab from './components/TheJourneyTab';
import ImpactStatsTab from './components/ImpactStatsTab';
import LeadershipTab from './components/LeadershipTab';
import JoinUsTab from './components/JoinUsTab';
import { VolunteerRegistration } from './types';
import { supabase, isSupabaseConfigured } from './lib/supabaseClient';

export default function App() {
  const [currentTab, setTab] = useState('journey');

  // Default registered volunteers
  const [recentVolunteers, setRecentVolunteers] = useState<VolunteerRegistration[]>([
    {
      fullName: 'Alex Johnson',
      college: 'Sophia College for Women',
      yearOfStudy: 'Sophomore (2nd Year)',
      city: 'Mumbai',
      phone: '+91 98200-55555',
      email: 'alex@sophia.edu',
      motivation: 'I want to actively change how our society views street animals. Looking to coordinate daily feeding drives near my campus!',
      availability: ['Saturdays', 'Sundays'],
      registeredAt: '16:12',
      category: 'Feeding & Nutrition',
      academicCategory: 'College Student'
    },
    {
      fullName: 'Rohan Sharma',
      college: 'IIT Bombay',
      yearOfStudy: 'Senior (4th Year)',
      city: 'Mumbai',
      phone: '+91 97699-22222',
      email: 'rohan@iitb.ac.in',
      motivation: 'As an engineering student, I want to help audit routes and supply chain logistics to optimize food distribution across neighborhoods.',
      availability: ['Weekday Mornings', 'Weekday Afternoons'],
      registeredAt: '15:45',
      category: 'Logistics & Inventory',
      academicCategory: 'College Student'
    },
    {
      fullName: 'Meera Sen',
      college: 'Calcutta University',
      yearOfStudy: 'Junior (3rd Year)',
      city: 'Kolkata',
      phone: '+91 90511-33333',
      email: 'meera@cu.edu.in',
      motivation: 'I love dogs and have basic first aid training. I want to assist rescue dispatchers in administering clinical checks safely.',
      availability: ['Saturdays', 'Schedules Flexible'],
      registeredAt: '14:20',
      category: 'Medical & Rescue',
      academicCategory: 'College Student'
    }
  ]);

  // Load volunteers from Supabase (falling back to localStorage if empty or offline)
  useEffect(() => {
    const fetchVolunteers = async () => {
      if (!isSupabaseConfigured) {
        console.warn('Supabase is not configured yet. Using local storage fallback.');
        loadLocalFallback();
        return;
      }
      try {
        const { data, error } = await supabase
          .from('volunteers')
          .select('*')
          .order('created_at', { ascending: false });

        if (error) {
          console.error('Error fetching volunteers from Supabase:', error.message);
          loadLocalFallback();
        } else if (data && data.length > 0) {
          const formatted: VolunteerRegistration[] = data.map((item: any) => ({
            fullName: item.full_name,
            college: item.college,
            yearOfStudy: item.year_of_study,
            city: item.city,
            phone: item.phone,
            email: item.email,
            motivation: item.motivation,
            availability: item.availability || [],
            category: item.category || 'Feeding & Nutrition',
            academicCategory: item.academic_category || 'College Student',
            registeredAt: new Date(item.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
          }));
          setRecentVolunteers(formatted);
        } else {
          loadLocalFallback();
        }
      } catch (err) {
        console.error('Failed to connect to Supabase:', err);
        loadLocalFallback();
      }
    };

    const loadLocalFallback = () => {
      const savedVolunteers = localStorage.getItem('fourth_paw_volunteers') || localStorage.getItem('paws_volunteers');
      if (savedVolunteers) {
        setRecentVolunteers(JSON.parse(savedVolunteers));
      }
    };

    fetchVolunteers();
  }, []);

  const handleRegisterVolunteer = async (newReg: VolunteerRegistration): Promise<boolean> => {
    if (!isSupabaseConfigured) {
      alert(
        'Configuration Error: VITE_SUPABASE_URL or VITE_SUPABASE_ANON_KEY environment variables are missing or incorrect in Vercel. Please check your project settings.'
      );
      return false;
    }
    // 2. Insert into Supabase database
    try {
      const { error } = await supabase
        .from('volunteers')
        .insert([
          {
            full_name: newReg.fullName,
            college: newReg.college,
            year_of_study: newReg.yearOfStudy,
            city: newReg.city,
            phone: newReg.phone,
            email: newReg.email,
            motivation: newReg.motivation,
            availability: newReg.availability,
            category: newReg.category,
            academic_category: newReg.academicCategory
          }
        ]);

      if (error) {
        console.error('Error inserting volunteer into Supabase:', error.message);
        alert('Database Error: ' + error.message);
        return false;
      } else {
        console.log('Successfully saved to Supabase backend.');
        // Update UI locally after successful database insert
        const updatedVolunteers = [newReg, ...recentVolunteers];
        setRecentVolunteers(updatedVolunteers);
        localStorage.setItem('fourth_paw_volunteers', JSON.stringify(updatedVolunteers));
        return true;
      }
    } catch (err: any) {
      console.error('Failed to submit to Supabase:', err);
      alert('Connection Error: ' + (err?.message || err));
      return false;
    }
  };

  // Tab change wrapper to automatically scroll to top
  const handleSetTab = (tab: string) => {
    setTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-surface text-on-surface font-sans flex flex-col justify-between selection:bg-primary-fixed selection:text-on-primary-fixed overflow-x-hidden">
      
      {/* Background flowing energy WebGL canvas */}
      <div className="fixed inset-0 w-full h-full z-0 opacity-40 mix-blend-overlay pointer-events-none">
        <ShaderCanvas />
      </div>

      {/* Persistent Navigation Header */}
      <Header 
        currentTab={currentTab} 
        setTab={handleSetTab} 
      />

      {/* Main Tab switching stage */}
      <main className="flex-grow z-10 relative">
        <AnimatePresence mode="wait">
          {currentTab === 'journey' && (
            <TheJourneyTab 
              key="journey"
              setTab={handleSetTab} 
            />
          )}

          {currentTab === 'impact' && (
            <ImpactStatsTab 
              key="impact"
              setTab={handleSetTab} 
            />
          )}

          {currentTab === 'leadership' && (
            <LeadershipTab 
              key="leadership"
              setTab={handleSetTab}
            />
          )}

          {currentTab === 'join' && (
            <JoinUsTab 
              key="join"
              onRegisterVolunteer={handleRegisterVolunteer}
              recentVolunteers={recentVolunteers}
            />
          )}
        </AnimatePresence>
      </main>

      {/* Site Footer */}
      <Footer setTab={handleSetTab} />

    </div>
  );
}
