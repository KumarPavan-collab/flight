import React, { useState, useEffect, useMemo } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { fetchFlightsAI } from '../services/geminiService';
import { Flight, SearchParams } from '../types';
import FlightResultCard from '../components/specific/FlightResultCard';

const SearchResultsPage: React.FC = () => {
  const [flights, setFlights] = useState<Flight[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [bestDealDate, setBestDealDate] = useState<string | null>(null);
  
  const location = useLocation();
  const navigate = useNavigate();
  const searchParams = useMemo(() => new URLSearchParams(location.search), [location.search]);

  useEffect(() => {
    const params: SearchParams = {
      origin: searchParams.get('origin') || '',
      destination: searchParams.get('destination') || '',
      departureDate: searchParams.get('departureDate') || '',
      passengers: parseInt(searchParams.get('passengers') || '1', 10),
      isStudent: searchParams.get('isStudent') === 'true',
    };

    if (!params.origin || !params.destination || !params.departureDate) {
      setError("Missing search parameters.");
      setLoading(false);
      return;
    }

    const getFlights = async () => {
      try {
        setLoading(true);
        setError(null);
        const result = await fetchFlightsAI(params);
        
        // Find the best deal to showcase the AI feature
        const sortedByPrice = [...result].sort((a, b) => a.base_price_economy - b.base_price_economy);
        if(sortedByPrice.length > 0) {
            const bestDate = new Date(sortedByPrice[0].departure_datetime).toISOString().split('T')[0];
            if (bestDate !== params.departureDate) {
                setBestDealDate(bestDate);
            }
        }

        setFlights(result);
      } catch (err) {
        setError("Failed to fetch flight data. Please try again.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    getFlights();
  }, [searchParams]);

  const handleSelectFlight = (flight: Flight) => {
    const isStudent = searchParams.get('isStudent') === 'true';
    navigate('/booking', { state: { flight, passengers: searchParams.get('passengers') || '1', isStudent } });
  };
  
  const requestedDateFlights = flights.filter(f => new Date(f.departure_datetime).toISOString().split('T')[0] === searchParams.get('departureDate'));

  return (
    <div>
      <div className="bg-white p-4 rounded-lg shadow-md mb-6">
        <h1 className="text-2xl font-bold">Search Results</h1>
        <p className="text-gray-600">
          {searchParams.get('origin')} to {searchParams.get('destination')} on {searchParams.get('departureDate')}
        </p>
         {bestDealDate && (
            <div className="mt-2 p-3 bg-green-100 text-accent rounded-md border border-green-200">
                <p className="font-semibold">✨ AI Suggestion: Cheaper flights available on {bestDealDate}!</p>
            </div>
        )}
      </div>

      {loading && (
        <div className="flex justify-center items-center py-10">
          <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-primary"></div>
          <p className="ml-4 text-lg">Our AI is finding the best deals for you...</p>
        </div>
      )}
      {error && <p className="text-center text-red-500">{error}</p>}
      
      {!loading && !error && (
        <div className="space-y-4">
            <h2 className="text-xl font-semibold">Flights on {searchParams.get('departureDate')}</h2>
            {requestedDateFlights.length > 0 ? (
                requestedDateFlights.map(flight => (
                    <FlightResultCard key={flight.id} flight={flight} onSelect={handleSelectFlight} />
                ))
            ) : <p>No flights found for the selected date.</p>}

            <h2 className="text-xl font-semibold mt-8">Other Dates</h2>
            {flights.filter(f => new Date(f.departure_datetime).toISOString().split('T')[0] !== searchParams.get('departureDate')).map(flight => (
                <FlightResultCard key={flight.id} flight={flight} onSelect={handleSelectFlight} />
            ))}
        </div>
      )}
    </div>
  );
};

export default SearchResultsPage;