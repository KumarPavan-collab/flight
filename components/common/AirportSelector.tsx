import React, { useState, useMemo, useRef } from 'react';
import { Airport } from '../../types';
import useOutsideClick from '../../hooks/useOutsideClick';

interface AirportSelectorProps {
  label: string;
  airports: Airport[];
  selectedValue: string;
  onSelect: (value: string) => void;
}

const AirportSelector: React.FC<AirportSelectorProps> = ({ label, airports, selectedValue, onSelect }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const wrapperRef = useRef<HTMLDivElement>(null);
  useOutsideClick(wrapperRef, () => setIsOpen(false));

  const selectedAirport = airports.find(a => a.iata_code === selectedValue);

  const filteredAirports = useMemo(() => {
    if (!searchTerm) {
      return airports;
    }
    return airports.filter(airport => 
      airport.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      airport.city.toLowerCase().includes(searchTerm.toLowerCase()) ||
      airport.iata_code.toLowerCase().includes(searchTerm.toLowerCase()) ||
      airport.country.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm, airports]);

  const handleSelect = (iata_code: string) => {
    onSelect(iata_code);
    setSearchTerm('');
    setIsOpen(false);
  };

  return (
    <div ref={wrapperRef} className="relative w-full">
      <label className="block text-sm font-medium text-gray-700">{label}</label>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="mt-1 block w-full pl-3 pr-10 py-2 text-left bg-white text-base border border-gray-300 focus:outline-none focus:ring-primary focus:border-primary sm:text-sm rounded-md"
      >
        <span className="block truncate">
          {selectedAirport ? `${selectedAirport.city} (${selectedAirport.iata_code})` : 'Select an airport'}
        </span>
        <span className="absolute inset-y-0 right-0 flex items-center pr-2 pointer-events-none">
          <svg className="h-5 w-5 text-gray-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
            <path fillRule="evenodd" d="M10 3a1 1 0 01.707.293l3 3a1 1 0 01-1.414 1.414L10 5.414 7.707 7.707a1 1 0 01-1.414-1.414l3-3A1 1 0 0110 3zm-3.707 9.293a1 1 0 011.414 0L10 14.586l2.293-2.293a1 1 0 011.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" />
          </svg>
        </span>
      </button>

      {isOpen && (
        <div className="absolute z-10 mt-1 w-full bg-white shadow-lg max-h-60 rounded-md py-1 text-base ring-1 ring-black ring-opacity-5 overflow-auto focus:outline-none sm:text-sm">
          <div className="p-2">
            <input
              type="text"
              autoFocus
              placeholder="Search by city, airport, or code..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-primary focus:border-primary"
            />
          </div>
          <ul role="listbox">
            {filteredAirports.length > 0 ? (
              filteredAirports.map(airport => (
                <li
                  key={airport.iata_code}
                  onClick={() => handleSelect(airport.iata_code)}
                  className="cursor-pointer select-none relative py-2 pl-3 pr-9 hover:bg-primary hover:text-white"
                  role="option"
                  aria-selected={selectedValue === airport.iata_code}
                >
                  <div className="flex flex-col">
                    <span className="font-semibold block truncate">{airport.city}, {airport.country} ({airport.iata_code})</span>
                    <span className="text-xs">{airport.name}</span>
                  </div>
                  {selectedValue === airport.iata_code && (
                    <span className="absolute inset-y-0 right-0 flex items-center pr-4 text-primary hover:text-white">
                      <svg className="h-5 w-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </span>
                  )}
                </li>
              ))
            ) : (
              <li className="cursor-default select-none relative py-2 px-4 text-gray-700">
                No airports found.
              </li>
            )}
          </ul>
        </div>
      )}
    </div>
  );
};

export default AirportSelector;
