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
      registeredAt: '16:12'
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
      registeredAt: '15:45'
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
      registeredAt: '14:20'
    }
  ]);

  // Persist state in localStorage to simulate real database functionality
  useEffect(() => {
    const savedVolunteers = localStorage.getItem('fourth_paw_volunteers') || localStorage.getItem('paws_volunteers');

    if (savedVolunteers) {
      setRecentVolunteers(JSON.parse(savedVolunteers));
    }
  }, []);

  const handleRegisterVolunteer = (newReg: VolunteerRegistration) => {
    const updatedVolunteers = [newReg, ...recentVolunteers];
    setRecentVolunteers(updatedVolunteers);
    localStorage.setItem('fourth_paw_volunteers', JSON.stringify(updatedVolunteers));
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
