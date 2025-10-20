
import React from 'react';
import { Flight } from '../../types';
import Icon from '../common/Icon';

interface FlightResultCardProps {
  flight: Flight;
  onSelect: (flight: Flight) => void;
}

const FlightResultCard: React.FC<FlightResultCardProps> = ({ flight, onSelect }) => {
  const formatTime = (date: string) => new Date(date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  const formatDate = (date: string) => new Date(date).toLocaleDateString([], { weekday: 'short', month: 'short', day: 'numeric' });

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden transition-all hover:shadow-xl">
      <div className="p-6 grid grid-cols-1 md:grid-cols-4 items-center gap-4">
        <div className="flex items-center space-x-4 col-span-1">
          <img src={`https://logo.clearbit.com/${flight.airline.name.replace(/\s+/g, '').toLowerCase()}.com`} alt={flight.airline.name} className="w-10 h-10 object-contain" />
          <div>
            <p className="font-semibold">{flight.airline.name}</p>
            <p className="text-sm text-gray-500">{flight.flight_number}</p>
          </div>
        </div>

        <div className="col-span-1 md:col-span-2 flex items-center justify-center space-x-4 text-center">
          <div>
            <p className="text-xl font-bold">{formatTime(flight.departure_datetime)}</p>
            <p className="text-sm text-gray-500">{flight.departure_airport.iata_code}</p>
          </div>
          <div className="flex flex-col items-center text-gray-500">
            <p className="text-xs">{Math.floor(flight.duration_minutes / 60)}h {flight.duration_minutes % 60}m</p>
            <div className="w-24 h-px bg-gray-300 my-1 relative">
                <Icon name="plane" className="w-4 h-4 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white px-1"/>
            </div>
            <p className="text-xs text-accent">{flight.stops > 0 ? `${flight.stops} stop(s)` : 'Direct'}</p>
          </div>
          <div>
            <p className="text-xl font-bold">{formatTime(flight.arrival_datetime)}</p>
            <p className="text-sm text-gray-500">{flight.arrival_airport.iata_code}</p>
          </div>
        </div>

        <div className="col-span-1 text-center md:text-right">
          <p className="text-2xl font-bold text-dark-gray">${flight.base_price_economy.toFixed(2)}</p>
          <p className="text-sm text-gray-500">per passenger</p>
          <button onClick={() => onSelect(flight)} className="mt-2 w-full md:w-auto bg-primary text-white px-4 py-2 rounded-lg font-semibold hover:bg-primary-dark transition-colors">
            Select Flight
          </button>
        </div>
      </div>
       <div className="bg-light-gray px-6 py-2 text-sm text-gray-600">
        Departure Date: {formatDate(flight.departure_datetime)}
      </div>
    </div>
  );
};

export default FlightResultCard;
