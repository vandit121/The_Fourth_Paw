export interface VolunteerRegistration {
  fullName: string;
  college: string;
  yearOfStudy: string;
  city: string;
  phone: string;
  email: string;
  motivation: string;
  availability: string[];
  registeredAt: string;
  category: string;
  academicCategory: string;
}

export interface TestimonialStory {
  id: string;
  name: string;
  college: string;
  image: string;
  rating: number;
  content: string;
}

export interface CityImpact {
  id: string;
  name: string;
  volunteers: string;
  dogsHelped: string;
  nextDriveDate: string;
  topPercent: number; // Y position on the map (approx)
  leftPercent: number; // X position on the map (approx)
}


