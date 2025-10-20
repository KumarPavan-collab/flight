import { Airport } from './types';

export const AIRPORTS: Airport[] = [
  // North America
  { iata_code: 'JFK', name: 'John F. Kennedy International Airport', city: 'New York', country: 'USA' },
  { iata_code: 'LAX', name: 'Los Angeles International Airport', city: 'Los Angeles', country: 'USA' },
  { iata_code: 'SFO', name: 'San Francisco International Airport', city: 'San Francisco', country: 'USA' },
  { iata_code: 'ORD', name: "O'Hare International Airport", city: 'Chicago', country: 'USA' },
  { iata_code: 'ATL', name: 'Hartsfield-Jackson Atlanta International Airport', city: 'Atlanta', country: 'USA' },
  { iata_code: 'MIA', name: 'Miami International Airport', city: 'Miami', country: 'USA' },
  { iata_code: 'YYZ', name: 'Toronto Pearson International Airport', city: 'Toronto', country: 'Canada' },
  { iata_code: 'YVR', name: 'Vancouver International Airport', city: 'Vancouver', country: 'Canada' },
  { iata_code: 'MEX', name: 'Mexico City International Airport', city: 'Mexico City', country: 'Mexico' },

  // Europe
  { iata_code: 'LHR', name: 'Heathrow Airport', city: 'London', country: 'United Kingdom' },
  { iata_code: 'CDG', name: 'Charles de Gaulle Airport', city: 'Paris', country: 'France' },
  { iata_code: 'AMS', name: 'Amsterdam Airport Schiphol', city: 'Amsterdam', country: 'Netherlands' },
  { iata_code: 'FRA', name: 'Frankfurt Airport', city: 'Frankfurt', country: 'Germany' },
  { iata_code: 'IST', name: 'Istanbul Airport', city: 'Istanbul', country: 'Turkey' },
  { iata_code: 'MAD', name: 'Madrid-Barajas Airport', city: 'Madrid', country: 'Spain' },
  { iata_code: 'FCO', name: 'Fiumicino Airport', city: 'Rome', country: 'Italy' },
  { iata_code: 'BCN', name: 'Barcelona-El Prat Airport', city: 'Barcelona', country: 'Spain' },
  { iata_code: 'MUC', name: 'Munich Airport', city: 'Munich', country: 'Germany' },
  { iata_code: 'ZRH', name: 'Zurich Airport', city: 'Zurich', country: 'Switzerland' },
  { iata_code: 'CPH', name: 'Copenhagen Airport', city: 'Copenhagen', country: 'Denmark' },
  { iata_code: 'VIE', name: 'Vienna International Airport', city: 'Vienna', country: 'Austria' },
  { iata_code: 'DUB', name: 'Dublin Airport', city: 'Dublin', country: 'Ireland' },
  
  // Asia
  { iata_code: 'HND', name: 'Tokyo Haneda Airport', city: 'Tokyo', country: 'Japan' },
  { iata_code: 'NRT', name: 'Narita International Airport', city: 'Tokyo', country: 'Japan' },
  { iata_code: 'DXB', name: 'Dubai International Airport', city: 'Dubai', country: 'UAE' },
  { iata_code: 'SIN', name: 'Singapore Changi Airport', city: 'Singapore', country: 'Singapore' },
  { iata_code: 'ICN', name: 'Incheon International Airport', city: 'Seoul', country: 'South Korea' },
  { iata_code: 'HKG', name: 'Hong Kong International Airport', city: 'Hong Kong', country: 'Hong Kong' },
  { iata_code: 'BKK', name: 'Suvarnabhumi Airport', city: 'Bangkok', country: 'Thailand' },
  { iata_code: 'PEK', name: 'Beijing Capital International Airport', city: 'Beijing', country: 'China' },
  { iata_code: 'PVG', name: 'Shanghai Pudong International Airport', city: 'Shanghai', country: 'China' },
  { iata_code: 'KUL', name: 'Kuala Lumpur International Airport', city: 'Kuala Lumpur', country: 'Malaysia' },
  { iata_code: 'DOH', name: 'Hamad International Airport', city: 'Doha', country: 'Qatar' },

  // India
  { iata_code: 'DEL', name: 'Indira Gandhi International Airport', city: 'New Delhi', country: 'India' },
  { iata_code: 'BOM', name: 'Chhatrapati Shivaji Maharaj International Airport', city: 'Mumbai', country: 'India' },
  { iata_code: 'BLR', name: 'Kempegowda International Airport', city: 'Bengaluru', country: 'India' },
  { iata_code: 'MAA', name: 'Chennai International Airport', city: 'Chennai', country: 'India' },
  { iata_code: 'CCU', name: 'Netaji Subhas Chandra Bose International Airport', city: 'Kolkata', country: 'India' },
  { iata_code: 'HYD', name: 'Rajiv Gandhi International Airport', city: 'Hyderabad', country: 'India' },
  { iata_code: 'AMD', name: 'Sardar Vallabhbhai Patel International Airport', city: 'Ahmedabad', country: 'India' },
  { iata_code: 'COK', name: 'Cochin International Airport', city: 'Kochi', country: 'India' },
  { iata_code: 'GOI', name: 'Dabolim Airport', city: 'Goa', country: 'India' },
  { iata_code: 'PNQ', name: 'Pune Airport', city: 'Pune', country: 'India' },
  { iata_code: 'JAI', name: 'Jaipur International Airport', city: 'Jaipur', country: 'India' },

  // Pakistan
  { iata_code: 'ISB', name: 'Islamabad International Airport', city: 'Islamabad', country: 'Pakistan' },
  { iata_code: 'KHI', name: 'Jinnah International Airport', city: 'Karachi', country: 'Pakistan' },
  { iata_code: 'LHE', name: 'Allama Iqbal International Airport', city: 'Lahore', country: 'Pakistan' },
  { iata_code: 'PEW', name: 'Bacha Khan International Airport', city: 'Peshawar', country: 'Pakistan' },
  { iata_code: 'MUX', name: 'Multan International Airport', city: 'Multan', country: 'Pakistan' },
  { iata_code: 'UET', name: 'Quetta International Airport', city: 'Quetta', country: 'Pakistan' },

  // Bangladesh
  { iata_code: 'DAC', name: 'Hazrat Shahjalal International Airport', city: 'Dhaka', country: 'Bangladesh' },
  { iata_code: 'CGP', name: 'Shah Amanat International Airport', city: 'Chittagong', country: 'Bangladesh' },
  { iata_code: 'ZYL', name: 'Osmani International Airport', city: 'Sylhet', country: 'Bangladesh' },
  
  // Australia / Oceania
  { iata_code: 'SYD', name: 'Sydney Airport', city: 'Sydney', country: 'Australia' },
  { iata_code: 'MEL', name: 'Melbourne Airport', city: 'Melbourne', country: 'Australia' },
  { iata_code: 'AKL', name: 'Auckland Airport', city: 'Auckland', country: 'New Zealand' },

  // South America
  { iata_code: 'GRU', name: 'São Paulo/Guarulhos International Airport', city: 'São Paulo', country: 'Brazil' },
  { iata_code: 'EZE', name: 'Ministro Pistarini International Airport', city: 'Buenos Aires', country: 'Argentina' },
  { iata_code: 'SCL', name: 'Arturo Merino Benítez International Airport', city: 'Santiago', country: 'Chile' },
  { iata_code: 'BOG', name: 'El Dorado International Airport', city: 'Bogotá', country: 'Colombia' },

  // Africa
  { iata_code: 'JNB', name: 'O. R. Tambo International Airport', city: 'Johannesburg', country: 'South Africa' },
  { iata_code: 'CAI', name: 'Cairo International Airport', city: 'Cairo', country: 'Egypt' },
  { iata_code: 'ADD', name: 'Bole International Airport', city: 'Addis Ababa', country: 'Ethiopia' },
  { iata_code: 'LOS', name: 'Murtala Muhammed International Airport', city: 'Lagos', country: 'Nigeria' },
];

export const SEAT_LAYOUT = {
  rows: 30,
  cols: ['A', 'B', 'C', 'D', 'E', 'F'],
  gapAfter: 'C',
  exitRows: [10, 20],
};

export const SEAT_PRICES = {
  standard: 0,
  extraLegroom: 50,
};

export const BAGGAGE_OPTIONS = [
  { value: 'none', label: 'No checked bag', price: 0 },
  { value: '15kg', label: '15kg Checked Bag', price: 25 },
  { value: '20kg', label: '20kg Checked Bag', price: 40 },
  { value: '25kg', label: '25kg Checked Bag', price: 55 },
];

export const MEAL_OPTIONS = [
  { value: 'none', label: 'No Meal', price: 0 },
  { value: 'vegetarian', label: 'Vegetarian', price: 15 },
  { value: 'non-vegetarian', label: 'Non-Vegetarian', price: 18 },
  { value: 'vegan', label: 'Vegan', price: 17 },
];