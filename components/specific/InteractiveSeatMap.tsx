
import React, { useState } from 'react';
import { Passenger } from '../../types';
import { SEAT_LAYOUT, SEAT_PRICES } from '../../constants';

interface InteractiveSeatMapProps {
  passengers: Passenger[];
  selectedSeats: { [passengerId: number]: string };
  setSelectedSeats: React.Dispatch<React.SetStateAction<{ [passengerId: number]: string }>>;
}

const InteractiveSeatMap: React.FC<InteractiveSeatMapProps> = ({ passengers, selectedSeats, setSelectedSeats }) => {
  const [currentPassengerIndex, setCurrentPassengerIndex] = useState(0);
  
  // In a real app, this would come from the API
  const occupiedSeats = ['1A', '1B', '5C', '10F', '12D'];

  const handleSeatClick = (seat: string) => {
    if (occupiedSeats.includes(seat) || Object.values(selectedSeats).includes(seat)) {
      return; // Cannot select occupied or already selected seats
    }
    
    const currentPassengerId = passengers[currentPassengerIndex].id;
    const newSelectedSeats = { ...selectedSeats, [currentPassengerId]: seat };
    setSelectedSeats(newSelectedSeats);

    // Move to the next passenger if not the last one
    if (currentPassengerIndex < passengers.length - 1) {
      setCurrentPassengerIndex(currentPassengerIndex + 1);
    }
  };

  const getSeatClass = (seat: string, row: number) => {
    let baseClass = "w-8 h-8 rounded-sm flex items-center justify-center text-xs font-semibold cursor-pointer transition-colors ";
    
    if (occupiedSeats.includes(seat)) {
      return baseClass + "bg-gray-400 text-white cursor-not-allowed";
    }
    if (Object.values(selectedSeats).includes(seat)) {
       const isCurrentPassengerSeat = selectedSeats[passengers[currentPassengerIndex].id] === seat;
       return baseClass + (isCurrentPassengerSeat ? "bg-accent text-white ring-2 ring-offset-2 ring-accent" : "bg-primary text-white");
    }
    if (SEAT_LAYOUT.exitRows.includes(row)) {
        return baseClass + "border-2 border-blue-400 text-blue-500 hover:bg-blue-100";
    }

    return baseClass + "bg-gray-200 text-gray-700 hover:bg-gray-300";
  };
  
  const currentPassenger = passengers[currentPassengerIndex];

  return (
    <div className="bg-light-gray p-4 rounded-lg">
      <div className="mb-4 p-2 bg-white rounded shadow-sm text-center">
        <p>Selecting seat for: <span className="font-bold text-primary">{currentPassenger.firstName || `Passenger ${currentPassenger.id}`}</span></p>
         {Object.keys(selectedSeats).length < passengers.length && <p className="text-sm text-gray-500">Please select a seat on the map below.</p>}
         {Object.keys(selectedSeats).length === passengers.length && <p className="text-sm text-accent font-semibold">All seats selected!</p>}
      </div>

      <div className="flex flex-col items-center">
        {Array.from({ length: SEAT_LAYOUT.rows }, (_, i) => i + 1).map(row => (
          <div key={row} className="flex items-center space-x-1 my-1">
            <div className="w-6 text-center text-sm text-gray-500">{row}</div>
            {SEAT_LAYOUT.cols.map(col => {
              const seat = `${row}${col}`;
              return (
                <React.Fragment key={seat}>
                  <div
                    onClick={() => handleSeatClick(seat)}
                    className={getSeatClass(seat, row)}
                  >
                    {col}
                  </div>
                  {col === SEAT_LAYOUT.gapAfter && <div className="w-6"></div>}
                </React.Fragment>
              );
            })}
             <div className="w-6 text-center text-sm text-gray-500">{row}</div>
          </div>
        ))}
      </div>
      
      <div className="mt-4 flex justify-center space-x-4 text-sm">
        <div className="flex items-center"><div className="w-4 h-4 rounded-sm bg-gray-200 mr-2"></div>Available</div>
        <div className="flex items-center"><div className="w-4 h-4 rounded-sm border-2 border-blue-400 mr-2"></div>Extra Legroom (+${SEAT_PRICES.extraLegroom})</div>
        <div className="flex items-center"><div className="w-4 h-4 rounded-sm bg-primary text-white mr-2"></div>Selected</div>
        <div className="flex items-center"><div className="w-4 h-4 rounded-sm bg-gray-400 mr-2"></div>Occupied</div>
      </div>
    </div>
  );
};

export default InteractiveSeatMap;
