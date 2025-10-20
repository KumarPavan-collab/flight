import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AIRPORTS } from '../../constants';
import Icon from '../common/Icon';
import AirportSelector from '../common/AirportSelector';

const FlightSearchForm: React.FC = () => {
  const [tripType, setTripType] = useState('round-trip');
  const [origin, setOrigin] = useState('JFK');
  const [destination, setDestination] = useState('LHR');
  const [departureDate, setDepartureDate] = useState(new Date().toISOString().split('T')[0]);
  const [returnDate, setReturnDate] = useState('');
  const [passengers, setPassengers] = useState(1);
  const [isStudent, setIsStudent] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const searchParams = new URLSearchParams({
      origin,
      destination,
      departureDate,
      passengers: passengers.toString(),
      isStudent: isStudent.toString(),
    });
    if (tripType === 'round-trip' && returnDate) {
      searchParams.append('returnDate', returnDate);
    }
    navigate(`/search?${searchParams.toString()}`);
  };

  return (
    <div className="bg-white p-8 rounded-lg shadow-xl max-w-4xl mx-auto">
      <div className="flex border-b mb-6">
        <button 
          className={`py-2 px-4 font-semibold ${tripType === 'round-trip' ? 'text-primary border-b-2 border-primary' : 'text-gray-500'}`}
          onClick={() => setTripType('round-trip')}
        >
          Round-trip
        </button>
        <button
          className={`py-2 px-4 font-semibold ${tripType === 'one-way' ? 'text-primary border-b-2 border-primary' : 'text-gray-500'}`}
          onClick={() => setTripType('one-way')}
        >
          One-way
        </button>
      </div>
      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 items-end">
        
        <div className="relative lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <AirportSelector
                label="From"
                airports={AIRPORTS}
                selectedValue={origin}
                onSelect={setOrigin}
              />
            </div>
            <div>
              <AirportSelector
                label="To"
                airports={AIRPORTS}
                selectedValue={destination}
                onSelect={setDestination}
              />
            </div>
            <button type="button" onClick={() => { setOrigin(destination); setDestination(origin); }} className="absolute top-1/2 right-1/2 translate-x-1/2 -translate-y-1/2 p-2 bg-white border rounded-full shadow-sm hover:bg-light-gray hidden md:block z-20">
                <Icon name="swap" className="w-5 h-5 text-gray-600"/>
            </button>
        </div>

        <div className="grid grid-cols-2 gap-4">
             <div>
                <label className="block text-sm font-medium text-gray-700">Depart</label>
                <input type="date" value={departureDate} onChange={e => setDepartureDate(e.target.value)} className="mt-1 p-2 w-full border rounded-md" min={new Date().toISOString().split('T')[0]} />
            </div>
            <div>
                <label className="block text-sm font-medium text-gray-700">Return</label>
                <input type="date" value={returnDate} onChange={e => setReturnDate(e.target.value)} disabled={tripType === 'one-way'} className="mt-1 p-2 w-full border rounded-md disabled:bg-gray-100" min={departureDate} />
            </div>
        </div>

        <div>
            <label className="block text-sm font-medium text-gray-700">Passengers</label>
            <input type="number" min="1" max="9" value={passengers} onChange={e => setPassengers(parseInt(e.target.value))} className="mt-1 p-2 w-full border rounded-md" />
             <div className="flex items-center mt-2">
                <input id="student-fare" type="checkbox" checked={isStudent} onChange={e => setIsStudent(e.target.checked)} className="h-4 w-4 text-primary focus:ring-primary border-gray-300 rounded" />
                <label htmlFor="student-fare" className="ml-2 block text-sm text-gray-700">Student discount</label>
            </div>
        </div>

        <button type="submit" className="bg-primary text-white p-3 rounded-lg font-semibold hover:bg-primary-dark transition-colors col-span-1 flex items-center justify-center">
            <Icon name="plane" className="w-5 h-5 mr-2 -rotate-45" />
            Search
        </button>
      </form>
    </div>
  );
};

export default FlightSearchForm;