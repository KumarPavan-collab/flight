import React, { useEffect, useMemo } from 'react';
import { Flight } from '../../types';
import { SEAT_LAYOUT, SEAT_PRICES, BAGGAGE_OPTIONS, MEAL_OPTIONS } from '../../constants';

interface BookingSummaryProps {
  flight: Flight;
  passengersCount: number;
  seats: { [passengerId: number]: string };
  ancillary: {
    baggage: string;
    meal: string;
  };
  onPriceChange: (newPrice: number) => void;
  isStudent?: boolean;
  isFirstTimeTraveler?: boolean;
}

const BookingSummary: React.FC<BookingSummaryProps> = ({ flight, passengersCount, seats, ancillary, onPriceChange, isStudent, isFirstTimeTraveler }) => {
  const formatTime = (date: string) => new Date(date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  const formatDate = (date: string) => new Date(date).toLocaleDateString([], { weekday: 'short', month: 'short', day: 'numeric' });

  const basePrice = flight.base_price_economy * passengersCount;
  const studentDiscount = isStudent ? basePrice * 0.10 : 0; // 10% student discount

  const seatPrice = useMemo(() => {
    return Object.values(seats).reduce((total, seat) => {
        const row = parseInt(seat.match(/\d+/)?.[0] || '0');
        if (SEAT_LAYOUT.exitRows.includes(row)) {
            return total + SEAT_PRICES.extraLegroom;
        }
        return total;
    }, 0);
  }, [seats]);
  
  const baggagePrice = useMemo(() => {
    if (isFirstTimeTraveler && ancillary.baggage === '15kg') {
      return 0; // Free 15kg bag for first-timers
    }
    const option = BAGGAGE_OPTIONS.find(o => o.value === ancillary.baggage);
    return (option?.price || 0) * passengersCount;
  }, [ancillary.baggage, passengersCount, isFirstTimeTraveler]);

  const mealPrice = useMemo(() => {
    const option = MEAL_OPTIONS.find(o => o.value === ancillary.meal);
    return (option?.price || 0) * passengersCount;
  }, [ancillary.meal, passengersCount]);
  
  const totalPrice = basePrice - studentDiscount + seatPrice + baggagePrice + mealPrice;

  useEffect(() => {
    onPriceChange(totalPrice);
  }, [totalPrice, onPriceChange]);

  return (
    <div className="bg-white p-6 rounded-lg shadow-lg sticky top-8">
      <h2 className="text-xl font-bold border-b pb-3 mb-4">Booking Summary</h2>
      
      <div className="mb-4">
        <div className="flex justify-between items-center">
          <h3 className="font-semibold">{flight.departure_airport.city} to {flight.arrival_airport.city}</h3>
          <p className="text-sm text-gray-500">{flight.airline.name}</p>
        </div>
        <p className="text-sm text-gray-500">{formatDate(flight.departure_datetime)}</p>
        <p className="text-sm text-gray-500">{formatTime(flight.departure_datetime)} - {formatTime(flight.arrival_datetime)}</p>
      </div>

      <div className="space-y-2 text-gray-700 border-t pt-4">
        <div className="flex justify-between">
          <span>Base Fare ({passengersCount} x ${flight.base_price_economy.toFixed(2)})</span>
          <span>${basePrice.toFixed(2)}</span>
        </div>
        {isStudent && (
          <div className="flex justify-between text-accent font-medium">
            <span>Student Discount (10%)</span>
            <span>-${studentDiscount.toFixed(2)}</span>
          </div>
        )}
        <div className="flex justify-between">
          <span>Seat Selection</span>
          <span>${seatPrice.toFixed(2)}</span>
        </div>
         <div className="flex justify-between">
          <span>Baggage</span>
          <span>
             {isFirstTimeTraveler && ancillary.baggage === '15kg' && <s className="text-gray-400 mr-1">${(BAGGAGE_OPTIONS.find(o=>o.value==='15kg')?.price || 0).toFixed(2)}</s>}
            ${baggagePrice.toFixed(2)}
          </span>
        </div>
         <div className="flex justify-between">
          <span>Meals</span>
          <span>${mealPrice.toFixed(2)}</span>
        </div>
        <div className="flex justify-between font-bold text-xl text-dark-gray border-t pt-3 mt-3">
          <span>Total Price</span>
          <span>${totalPrice.toFixed(2)}</span>
        </div>
      </div>
    </div>
  );
};

export default BookingSummary;