export interface Airport {
  iata_code: string;
  name: string;
  city: string;
  country: string;
}

export interface Airline {
  name: string;
  iata_code: string;
}

export interface Flight {
  id: string;
  flight_number: string;
  airline: Airline;
  departure_airport: Airport;
  arrival_airport: Airport;
  departure_datetime: string;
  arrival_datetime: string;
  duration_minutes: number;
  stops: number;
  base_price_economy: number;
}

export interface SearchParams {
  origin: string;
  destination: string;
  departureDate: string;
  returnDate?: string;
  passengers: number;
  isStudent?: boolean;
}

export interface Passenger {
  id: number;
  firstName: string;
  lastName: string;
  dateOfBirth: string;
}

export interface BookingDetails {
  flight: Flight;
  passengers: Passenger[];
  seats: { [passengerId: number]: string };
  ancillary: {
    baggage: string;
    meal: string;
  };
  totalPrice: number;
  isStudent?: boolean;
}