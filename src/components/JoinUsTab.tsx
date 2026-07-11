import { useState, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Rocket, 
  ArrowRight, 
  ArrowLeft, 
  Smile, 
  GraduationCap, 
  MapPin, 
  Phone, 
  Mail, 
  Calendar, 
  Heart, 
  Users, 
  BookOpen, 
  Sparkles, 
  FileCheck2 
} from 'lucide-react';
import { VolunteerRegistration } from '../types';

interface JoinUsTabProps {
  key?: string;
  onRegisterVolunteer: (newReg: VolunteerRegistration) => Promise<boolean>;
  recentVolunteers: VolunteerRegistration[];
}

export default function JoinUsTab({ onRegisterVolunteer, recentVolunteers }: JoinUsTabProps) {
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Form states
  const [fullName, setFullName] = useState('');
  const [college, setCollege] = useState('');
  const [yearOfStudy, setYearOfStudy] = useState('Class 1');
  const [city, setCity] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [motivation, setMotivation] = useState('');
  const [availability, setAvailability] = useState<string[]>([]);
  const [category, setCategory] = useState('Feeding & Nutrition');
  
  const [isRegistered, setIsRegistered] = useState(false);

  // Handlers
  const handleAvailabilityToggle = (option: string) => {
    if (availability.includes(option)) {
      setAvailability(availability.filter(item => item !== option));
    } else {
      setAvailability([...availability, option]);
    }
  };

  const handleNextStep = () => {
    if (step === 1) {
      if (!fullName.trim() || !college.trim() || !city.trim()) {
        alert('Please fill out all identity details first.');
        return;
      }
    } else if (step === 2) {
      if (!phone.trim() || !email.trim()) {
        alert('Please fill out all contact details first.');
        return;
      }
      if (phone.length !== 10) {
        alert('Please enter a valid 10-digit phone number.');
        return;
      }
      if (email.includes(' ')) {
        alert('no spaces should be used in email address!');
        return;
      }
      if (!email.includes('@') || !email.includes('.com')) {
        alert('Please enter a valid email address containing "@" and ".com".');
        return;
      }
    }
    setStep(step + 1);
  };

  const handlePrevStep = () => {
    setStep(step - 1);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!motivation.trim()) {
      alert('Please share your motivation for joining.');
      return;
    }

    setIsSubmitting(true);

    const academicCategory = yearOfStudy.startsWith('Class') ? 'School Student' : 'College Student';

    const newReg: VolunteerRegistration = {
      fullName,
      college,
      yearOfStudy,
      city,
      phone: `+91 ${phone}`,
      email,
      motivation,
      availability,
      category,
      academicCategory,
      registeredAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    const success = await onRegisterVolunteer(newReg);
    setIsSubmitting(false);
    if (success) {
      setIsRegistered(true);
    }
  };

  const resetForm = () => {
    setFullName('');
    setCollege('');
    setYearOfStudy('Class 1');
    setCity('');
    setPhone('');
    setEmail('');
    setMotivation('');
    setAvailability([]);
    setCategory('Feeding & Nutrition');
    setStep(1);
    setIsRegistered(false);
  };

  // Step Indicators
  const stepConfig = [
    { num: 1, name: 'Identity', desc: 'Tell us who you are' },
    { num: 2, name: 'Contact', desc: 'How can we reach you?' },
    { num: 3, name: 'Motivation', desc: 'The Final Stretch' }
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      className="pt-28 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        
        {/* Left Side: Dynamic Info Panel */}
        <div className="lg:col-span-5 space-y-8 lg:sticky lg:top-28">
          
          <div className="space-y-4">
            <span className="bg-tertiary-container/20 text-tertiary px-4 py-1 rounded-full font-headline text-xs font-bold uppercase tracking-wider">
              The Movement
            </span>
            <h1 className="font-headline text-4xl md:text-5xl font-extrabold tracking-tight text-on-surface leading-tight">
              Join the movement
            </h1>
            <p className="font-sans text-sm md:text-base text-on-surface-variant leading-relaxed max-w-lg">
              Join hundreds of students in a mission to transform the lives of stray dogs. Your hands, your time, their future.
            </p>
          </div>

          {/* Embedded Visual Spotlight Block */}
          <div className="relative rounded-[2rem] overflow-hidden shadow-2xl h-[340px] group border border-primary/5">
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuD4KnGwU8393BpilENmak9YHXR2SkwTueeG4_ols3kPhAYYNN-CKQjaEJkJluh3aw8McMSxrhqSGVN5jZzcTQ9UrN490C5kzYXrVX98514g998VLpDlQ9RRrrIfXrpBmFdI1x5VNsSzx76Vg7bYwiroXmOXjsz1w3TNeNcfJJsxd1caEGAfouGH5LeDXwho81SI0kGjZxvZg8UknoZ0HT1K1ICHEmUGh1vVwj73ZUggrPkro0BTP3zg"
              alt="Gently shaking hand of dog"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-6">
              <div className="glass-card p-5 rounded-2xl border border-white/20">
                <h3 className="font-headline text-base font-bold text-primary mb-1">Impact First</h3>
                <p className="font-sans text-xs text-on-surface-variant">
                  Last month, our student volunteers provided 1,200+ medical checks and 4,500+ organic meals.
                </p>
              </div>
            </div>
          </div>



        </div>

        {/* Right Side: Step Registration Form Canvas */}
        <div className="lg:col-span-7 bg-surface-container-lowest rounded-[2.5rem] p-6 md:p-10 shadow-xl border border-primary/5">
          
          {isRegistered ? (
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="text-center py-12 space-y-6"
            >
              <div className="w-20 h-20 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto animate-bounce">
                <Sparkles className="w-10 h-10" />
              </div>
              <div className="space-y-2">
                <h2 className="font-headline text-3xl font-extrabold text-on-surface">You are Registered!</h2>
                <p className="font-sans text-sm text-on-surface-variant max-w-md mx-auto leading-relaxed">
                  Welcome to the The Fourth Paw movement, <span className="font-bold text-primary">{fullName}</span>! Your details have been submitted to our coordinators in <span className="font-bold text-primary">{city}</span>. A chapter leader will connect with you via email ({email}) within 48 hours for onboarding.
                </p>
              </div>

              <div className="pt-6">
                <button
                  type="button"
                  onClick={resetForm}
                  className="bg-primary hover:bg-primary-container text-white px-8 py-3.5 rounded-full font-headline text-sm font-bold shadow-md hover:scale-105 transition-all"
                >
                  Register Another Volunteer
                </button>
              </div>
            </motion.div>
          ) : (
            <div className="space-y-8">
              
              {/* Progress Indicator */}
              <div>
                <div className="flex justify-between items-center mb-3">
                  <span className="font-headline text-xs font-bold text-primary uppercase tracking-widest">
                    Step {step} of 3
                  </span>
                  <span className="font-headline text-xs font-bold text-on-surface-variant uppercase">
                    {stepConfig[step - 1].name}
                  </span>
                </div>
                <div className="h-2 bg-surface-container rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-primary-container transition-all duration-500"
                    style={{ width: `${(step / 3) * 100}%` }}
                  />
                </div>
              </div>

              {/* Form step wrapper */}
              <form onSubmit={handleSubmit} className="space-y-8">
                
                <AnimatePresence mode="wait">
                  {step === 1 && (
                    <motion.div
                      key="step1"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="space-y-6"
                    >
                      <h2 className="font-headline text-2xl font-extrabold text-on-surface">
                        Tell us who you are
                      </h2>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Name */}
                        <div className="space-y-2">
                          <label className="font-headline text-xs font-bold text-on-surface-variant ml-1 uppercase tracking-wider flex items-center gap-1">
                            <Smile className="w-3.5 h-3.5" />
                            <span>Full Name</span>
                          </label>
                          <input
                            type="text"
                            required
                            value={fullName}
                            onChange={(e) => setFullName(e.target.value)}
                            placeholder="Alex Johnson"
                            className="w-full bg-surface-container border border-outline-variant/30 rounded-2xl p-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent placeholder:text-outline-variant"
                          />
                        </div>

                        {/* College */}
                        <div className="space-y-2">
                          <label className="font-headline text-xs font-bold text-on-surface-variant ml-1 uppercase tracking-wider flex items-center gap-1">
                            <GraduationCap className="w-3.5 h-3.5" />
                            <span>School / College</span>
                          </label>
                          <input
                            type="text"
                            required
                            value={college}
                            onChange={(e) => setCollege(e.target.value)}
                            placeholder="e.g. KV School, IIT Bombay"
                            className="w-full bg-surface-container border border-outline-variant/30 rounded-2xl p-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent placeholder:text-outline-variant"
                          />
                        </div>

                        {/* Year of Study */}
                        <div className="space-y-2">
                          <label className="font-headline text-xs font-bold text-on-surface-variant ml-1 uppercase tracking-wider flex items-center gap-1">
                            <GraduationCap className="w-3.5 h-3.5" />
                            <span>Year of Study</span>
                          </label>
                          <select
                            value={yearOfStudy}
                            onChange={(e) => setYearOfStudy(e.target.value)}
                            className="w-full bg-surface-container border border-outline-variant/30 rounded-2xl p-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent appearance-none"
                          >
                            <option value="Class 1">Class 1</option>
                            <option value="Class 2">Class 2</option>
                            <option value="Class 3">Class 3</option>
                            <option value="Class 4">Class 4</option>
                            <option value="Class 5">Class 5</option>
                            <option value="Class 6">Class 6</option>
                            <option value="Class 7">Class 7</option>
                            <option value="Class 8">Class 8</option>
                            <option value="Class 9">Class 9</option>
                            <option value="Class 10">Class 10</option>
                            <option value="Class 11">Class 11</option>
                            <option value="Class 12">Class 12</option>
                            <option value="College 1st Year">College 1st Year</option>
                            <option value="College 2nd Year">College 2nd Year</option>
                            <option value="College 3rd Year">College 3rd Year</option>
                            <option value="College 4th Year">College 4th Year</option>
                          </select>
                        </div>

                        {/* City */}
                        <div className="space-y-2">
                          <label className="font-headline text-xs font-bold text-on-surface-variant ml-1 uppercase tracking-wider flex items-center gap-1">
                            <MapPin className="w-3.5 h-3.5" />
                            <span>Current City</span>
                          </label>
                          <input
                            type="text"
                            required
                            value={city}
                            onChange={(e) => setCity(e.target.value)}
                            placeholder="Mumbai"
                            className="w-full bg-surface-container border border-outline-variant/30 rounded-2xl p-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent placeholder:text-outline-variant"
                          />
                        </div>
                      </div>

                      <div className="pt-4">
                        <button
                          type="button"
                          onClick={handleNextStep}
                          className="w-full sm:w-auto bg-primary hover:bg-primary-container text-white px-8 py-4 rounded-full font-headline text-sm font-bold transition-all duration-300 flex items-center justify-center gap-2 group cursor-pointer"
                        >
                          <span>Next Step</span>
                          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </button>
                      </div>
                    </motion.div>
                  )}

                  {step === 2 && (
                    <motion.div
                      key="step2"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="space-y-6"
                    >
                      <h2 className="font-headline text-2xl font-extrabold text-on-surface">
                        How can we reach you?
                      </h2>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Phone */}
                        <div className="space-y-2">
                          <label className="font-headline text-xs font-bold text-on-surface-variant ml-1 uppercase tracking-wider flex items-center gap-1">
                            <Phone className="w-3.5 h-3.5" />
                            <span>Phone Number</span>
                          </label>
                          <div className="relative flex items-center">
                            <span className="absolute left-4 text-sm font-headline font-semibold text-primary select-none">
                              +91
                            </span>
                            <input
                              type="tel"
                              required
                              value={phone}
                              onChange={(e) => {
                                // Enforce only digits, no special characters, no alphabets
                                const cleaned = e.target.value.replace(/\D/g, '');
                                // Limit to 10 digits
                                const limited = cleaned.slice(0, 10);
                                setPhone(limited);
                              }}
                              placeholder="9900088888"
                              className="w-full bg-surface-container border border-outline-variant/30 rounded-2xl py-4 pr-4 pl-14 text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent placeholder:text-outline-variant font-mono tracking-wider"
                            />
                          </div>
                        </div>

                        {/* Email */}
                        <div className="space-y-2">
                          <label className="font-headline text-xs font-bold text-on-surface-variant ml-1 uppercase tracking-wider flex items-center gap-1">
                            <Mail className="w-3.5 h-3.5" />
                            <span>Email Address</span>
                          </label>
                          <input
                            type="email"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="alex@student.edu"
                            className="w-full bg-surface-container border border-outline-variant/30 rounded-2xl p-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent placeholder:text-outline-variant"
                          />
                          {email.includes(' ') && (
                            <p className="text-red-500 text-xs font-sans mt-1 ml-1 font-semibold">
                              no spaces should be used in email address!
                            </p>
                          )}
                        </div>

                        {/* Availability Checkboxes */}
                        <div className="space-y-3 md:col-span-2">
                          <label className="font-headline text-xs font-bold text-on-surface-variant ml-1 uppercase tracking-wider flex items-center gap-1">
                            <Calendar className="w-3.5 h-3.5" />
                            <span>Availability</span>
                          </label>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            {['Saturdays', 'Sundays', 'Weekday Mornings', 'Weekday Afternoons', 'Schedules Flexible'].map((option) => (
                              <label
                                key={option}
                                className={`flex items-center gap-3 p-3.5 rounded-2xl border cursor-pointer select-none transition-all ${
                                  availability.includes(option)
                                    ? 'bg-primary/10 border-primary text-primary font-bold shadow-sm'
                                    : 'bg-surface-container border-outline-variant/20 hover:bg-surface-container-high text-on-surface-variant'
                                }`}
                              >
                                <input
                                  type="checkbox"
                                  checked={availability.includes(option)}
                                  onChange={() => handleAvailabilityToggle(option)}
                                  className="hidden"
                                />
                                <span className="text-xs">{option}</span>
                              </label>
                            ))}
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-col sm:flex-row gap-3 pt-4">
                        <button
                          type="button"
                          onClick={handlePrevStep}
                          className="sm:order-1 bg-surface-container hover:bg-surface-container-high text-on-surface-variant px-8 py-4 rounded-full font-headline text-sm font-bold transition-all cursor-pointer"
                        >
                          Back
                        </button>
                        <button
                          type="button"
                          onClick={handleNextStep}
                          className="sm:order-2 bg-primary hover:bg-primary-container text-white px-8 py-4 rounded-full font-headline text-sm font-bold transition-all duration-300 flex items-center justify-center gap-2 group cursor-pointer"
                        >
                          <span>Final Steps</span>
                          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </button>
                      </div>
                    </motion.div>
                  )}

                  {step === 3 && (
                    <motion.div
                      key="step3"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="space-y-6"
                    >
                      <h2 className="font-headline text-2xl font-extrabold text-on-surface">
                        The Final Stretch
                      </h2>

                      <div className="space-y-6">
                        {/* Category Dropdown */}
                        <div className="space-y-2">
                          <label className="font-headline text-xs font-bold text-on-surface-variant ml-1 uppercase tracking-wider flex items-center gap-1">
                            <Sparkles className="w-3.5 h-3.5" />
                            <span>Area of Interest / Category</span>
                          </label>
                          <div className="relative">
                            <select
                              value={category}
                              onChange={(e) => setCategory(e.target.value)}
                              className="w-full bg-surface-container border border-outline-variant/30 rounded-2xl p-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent appearance-none"
                            >
                              <option value="Feeding & Nutrition">Feeding & Nutrition (Feeding drives & health monitoring)</option>
                              <option value="Medical & Rescue">Medical & Rescue (First-aid support & clinic transports)</option>
                              <option value="Logistics & Inventory">Logistics & Inventory (Food supply audits & routes mapping)</option>
                              <option value="Adoption & Advocacy">Adoption & Advocacy (Coordination & community outreach)</option>
                            </select>
                          </div>
                        </div>

                        {/* Motivation */}
                        <div className="space-y-2">
                          <label className="font-headline text-xs font-bold text-on-surface-variant ml-1 uppercase tracking-wider flex items-center gap-1">
                            <BookOpen className="w-3.5 h-3.5" />
                            <span>What brings you here?</span>
                          </label>
                          <textarea
                            required
                            rows={4}
                            value={motivation}
                            onChange={(e) => setMotivation(e.target.value)}
                            placeholder="Share your motivation... We'd love to hear your story."
                            className="w-full bg-surface-container border border-outline-variant/30 rounded-[1.5rem] p-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent placeholder:text-outline-variant resize-none"
                          />
                        </div>
                      </div>

                      <div className="flex flex-col sm:flex-row gap-3 pt-4">
                        <button
                          type="button"
                          onClick={handlePrevStep}
                          className="sm:order-1 bg-surface-container hover:bg-surface-container-high text-on-surface-variant px-8 py-4 rounded-full font-headline text-sm font-bold transition-all cursor-pointer"
                        >
                          Back
                        </button>
                        <button
                          type="submit"
                          disabled={isSubmitting}
                          className="sm:order-2 flex-grow bg-primary hover:bg-primary-container disabled:bg-primary/50 disabled:cursor-not-allowed text-white px-8 py-4 rounded-full font-headline text-sm font-bold transition-all flex items-center justify-center gap-2 shadow-lg shadow-primary/20 hover:scale-[1.02] cursor-pointer"
                        >
                          <span>{isSubmitting ? 'Joining...' : 'Join the Movement'}</span>
                          <Rocket className="w-4 h-4 shrink-0" />
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

              </form>
            </div>
          )}

        </div>

      </div>

    </motion.div>
  );
}
