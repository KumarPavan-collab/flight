
import { GoogleGenAI, Type } from "@google/genai";
import { Flight, SearchParams } from '../types';

// Assume API_KEY is set in the environment
const API_KEY = process.env.API_KEY;
if (!API_KEY) {
  console.warn("API_KEY is not set. Using a mock response.");
}
const ai = new GoogleGenAI({ apiKey: API_KEY });

const MOCK_FLIGHTS: Flight[] = [
    {
      "id": "FL-001", "flight_number": "AA100", "airline": { "name": "American Airlines", "iata_code": "AA" },
      "departure_airport": { "iata_code": "JFK", "name": "John F. Kennedy Intl", "city": "New York", "country": "USA" },
      "arrival_airport": { "iata_code": "LAX", "name": "Los Angeles Intl", "city": "Los Angeles", "country": "USA" },
      "departure_datetime": new Date(new Date().setDate(new Date().getDate() + 10)).toISOString(),
      "arrival_datetime": new Date(new Date().setDate(new Date().getDate() + 10)).toISOString(),
      "duration_minutes": 360, "stops": 0, "base_price_economy": 350.00
    },
    {
      "id": "FL-002", "flight_number": "UA200", "airline": { "name": "United Airlines", "iata_code": "UA" },
      "departure_airport": { "iata_code": "JFK", "name": "John F. Kennedy Intl", "city": "New York", "country": "USA" },
      "arrival_airport": { "iata_code": "LAX", "name": "Los Angeles Intl", "city": "Los Angeles", "country": "USA" },
      "departure_datetime": new Date(new Date().setDate(new Date().getDate() + 9)).toISOString(),
      "arrival_datetime": new Date(new Date().setDate(new Date().getDate() + 9)).toISOString(),
      "duration_minutes": 420, "stops": 1, "base_price_economy": 280.50
    },
     {
      "id": "FL-003", "flight_number": "DL300", "airline": { "name": "Delta Air Lines", "iata_code": "DL" },
      "departure_airport": { "iata_code": "JFK", "name": "John F. Kennedy Intl", "city": "New York", "country": "USA" },
      "arrival_airport": { "iata_code": "LAX", "name": "Los Angeles Intl", "city": "Los Angeles", "country": "USA" },
      "departure_datetime": new Date(new Date().setDate(new Date().getDate() + 11)).toISOString(),
      "arrival_datetime": new Date(new Date().setDate(new Date().getDate() + 11)).toISOString(),
      "duration_minutes": 350, "stops": 0, "base_price_economy": 320.00
    }
];

const flightSchema = {
  type: Type.ARRAY,
  items: {
    type: Type.OBJECT,
    properties: {
      id: { type: Type.STRING, description: "A unique flight ID" },
      flight_number: { type: Type.STRING },
      airline: {
        type: Type.OBJECT,
        properties: {
          name: { type: Type.STRING },
          iata_code: { type: Type.STRING }
        }
      },
      departure_airport: {
        type: Type.OBJECT,
        properties: {
          iata_code: { type: Type.STRING },
          name: { type: Type.STRING },
          city: { type: Type.STRING },
          country: { type: Type.STRING }
        }
      },
      arrival_airport: {
        type: Type.OBJECT,
        properties: {
          iata_code: { type: Type.STRING },
          name: { type: Type.STRING },
          city: { type: Type.STRING },
          country: { type: Type.STRING }
        }
      },
      departure_datetime: { type: Type.STRING, description: "ISO 8601 format" },
      arrival_datetime: { type: Type.STRING, description: "ISO 8601 format" },
      duration_minutes: { type: Type.INTEGER },
      stops: { type: Type.INTEGER },
      base_price_economy: { type: Type.NUMBER }
    },
    required: ["id", "flight_number", "airline", "departure_airport", "arrival_airport", "departure_datetime", "arrival_datetime", "duration_minutes", "stops", "base_price_economy"]
  }
};

export const fetchFlightsAI = async (params: SearchParams): Promise<Flight[]> => {
  if (!API_KEY) {
      return Promise.resolve(MOCK_FLIGHTS);
  }

  const prompt = `
    You are an advanced flight data simulation API. Your task is to generate a list of flight options based on the following user query.
    
    User Query:
    - Origin: ${params.origin}
    - Destination: ${params.destination}
    - Departure Date: ${params.departureDate}
    - Passengers: ${params.passengers}

    Instructions:
    1.  Generate 5-10 realistic flight options for the specified route.
    2.  Include flights for the requested departure date.
    3.  To simulate a "Best Date to Fly" feature, also generate flight options for the 3 days before and 3 days after the requested date.
    4.  For these alternate dates, subtly adjust the 'base_price_economy' to be slightly lower than the price on the user's requested date to create the illusion of better deals.
    5.  Ensure all generated data is realistic (flight numbers, durations, airlines, etc.).
    6.  Your entire response MUST be a valid JSON array of objects, conforming to the provided schema. Do not include any text, explanation, or markdown formatting outside of the JSON array.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: flightSchema,
      },
    });

    const jsonText = response.text.trim();
    const flights = JSON.parse(jsonText) as Flight[];
    return flights;

  } catch (error) {
    console.error("Error fetching flights from Gemini API:", error);
    // Fallback to mock data on API error
    return MOCK_FLIGHTS;
  }
};
