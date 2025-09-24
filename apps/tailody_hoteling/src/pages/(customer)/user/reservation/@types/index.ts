interface Pet {
  id: string;
  name: string;
  species: "dog" | "cat";
  breed: string;
  age: number;
  sex: "M" | "F";
  weight: number;
  avatarUrl?: string;
}

interface Branch {
  id: string;
  name: string;
  address: string;
  distance: string;
  serviceType: string;
  operatingHours: string;
  phone: string;
  rating: number;
}

interface House {
  id: string;
  name: string;
  type: "MUTE" | "PREMIUM";
  size: string;
  maxWeight: string;
  description: string;
  features: string[];
  image?: string;
}

interface ReservationData {
  selectedPet: Pet | null;
  selectedBranch: string;
  selectedHouse: string;
  isDayOnly: boolean;
  startDate: Date | null;
  endDate: Date | null;
  startTime: string;
  endTime: string;
  requirements: string;
  additionalNotes: string;
}

export type { Pet, ReservationData, Branch, House };
