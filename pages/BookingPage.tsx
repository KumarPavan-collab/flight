import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Flight, Passenger } from '../types';
import InteractiveSeatMap from '../components/specific/InteractiveSeatMap';
import BookingSummary from '../components/specific/BookingSummary';
import { BAGGAGE_OPTIONS, MEAL_OPTIONS } from '../constants';

const BookingPage: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  
  const { flight, passengers: numPassengersStr, isStudent }: { flight: Flight, passengers: string, isStudent: boolean } = location.state || {};
  const numPassengers = parseInt(numPassengersStr || '1', 10);

  const [step, setStep] = useState(1);
  const [passengers, setPassengers] = useState<Passenger[]>(
    Array.from({ length: numPassengers }, (_, i) => ({ id: i + 1, firstName: '', lastName: '', dateOfBirth: '' }))
  );
  const [seats, setSeats] = useState<{ [passengerId: number]: string }>({});
  const [ancillary, setAncillary] = useState({ baggage: 'none', meal: 'none' });
  const [isFirstTimeTraveler, setIsFirstTimeTraveler] = useState(false);
  const [totalPrice, setTotalPrice] = useState(flight?.base_price_economy * numPassengers || 0);

  useEffect(() => {
    if (!flight) {
      navigate('/');
    }
  }, [flight, navigate]);
  
  const handleNext = () => setStep(s => s + 1);
  const handleBack = () => setStep(s => s - 1);

  const handlePassengerChange = (index: number, field: keyof Passenger, value: string) => {
    const updatedPassengers = [...passengers];
    updatedPassengers[index] = { ...updatedPassengers[index], [field]: value };
    setPassengers(updatedPassengers);
  };
  
  const handleBookingConfirm = () => {
     navigate('/confirmation', { state: { 
       bookingDetails: { flight, passengers, seats, ancillary, totalPrice, isStudent }
     } });
  };
  
  if (!flight) return null;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div className="lg:col-span-2 bg-white p-8 rounded-lg shadow-lg">
        <h1 className="text-3xl font-bold mb-6">Booking Details</h1>
        {/* Step Indicator */}
        <div className="flex items-center justify-center mb-8 space-x-4">
            {['Passengers', 'Seats', 'Extras', 'Payment'].map((s, i) => (
                <React.Fragment key={s}>
                    <div className="flex items-center">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center ${step >= i + 1 ? 'bg-primary text-white' : 'bg-gray-200 text-gray-500'}`}>
                            {i+1}
                        </div>
                        <span className={`ml-2 font-medium ${step >= i + 1 ? 'text-primary' : 'text-gray-500'}`}>{s}</span>
                    </div>
                    {i < 3 && <div className="flex-1 h-px bg-gray-200"></div>}
                </React.Fragment>
            ))}
        </div>

        {step === 1 && (
          <div>
            <h2 className="text-2xl font-semibold mb-4">Passenger Information</h2>
            {passengers.map((p, index) => (
              <div key={p.id} className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4 border-b pb-4">
                <h3 className="md:col-span-3 font-semibold">Passenger {index + 1}</h3>
                <input type="text" placeholder="First Name" value={p.firstName} onChange={e => handlePassengerChange(index, 'firstName', e.target.value)} className="p-2 border rounded" />
                <input type="text" placeholder="Last Name" value={p.lastName} onChange={e => handlePassengerChange(index, 'lastName', e.target.value)} className="p-2 border rounded" />
                <input type="date" value={p.dateOfBirth} onChange={e => handlePassengerChange(index, 'dateOfBirth', e.target.value)} className="p-2 border rounded" />
              </div>
            ))}
          </div>
        )}

        {step === 2 && (
          <div>
            <h2 className="text-2xl font-semibold mb-4">Select Your Seats</h2>
            <InteractiveSeatMap 
              passengers={passengers} 
              selectedSeats={seats}
              setSelectedSeats={setSeats}
            />
          </div>
        )}

        {step === 3 && (
            <div>
                 <h2 className="text-2xl font-semibold mb-4">Add Extras</h2>
                 <div className="space-y-6">
                    <div>
                        <h3 className="text-lg font-medium">Baggage</h3>
                        <select value={ancillary.baggage} onChange={e => setAncillary(a => ({...a, baggage: e.target.value}))} className="mt-2 p-2 border rounded w-full md:w-1/2">
                            {BAGGAGE_OPTIONS.map(opt => <option key={opt.value} value={opt.value}>{opt.label} (+${opt.price})</option>)}
                        </select>
                         <div className="mt-2">
                            <label className="flex items-center">
                                <input 
                                    type="checkbox" 
                                    checked={isFirstTimeTraveler} 
                                    onChange={e => setIsFirstTimeTraveler(e.target.checked)}
                                    className="h-4 w-4 text-primary focus:ring-primary border-gray-300 rounded" 
                                />
                                <span className="ml-2 text-sm text-gray-700">I'm a first-time traveler with AeroBook AI</span>
                            </label>
                            <p className="text-xs text-gray-500 ml-6">Enjoy a complimentary 15kg checked bag!</p>
                        </div>
                    </div>
                    <div>
                        <h3 className="text-lg font-medium">In-flight Meal</h3>
                        <select value={ancillary.meal} onChange={e => setAncillary(a => ({...a, meal: e.target.value}))} className="mt-2 p-2 border rounded w-full md:w-1/2">
                            {MEAL_OPTIONS.map(opt => <option key={opt.value} value={opt.value}>{opt.label} (+${opt.price})</option>)}
                        </select>
                    </div>
                 </div>
            </div>
        )}

        {step === 4 && (
            <div>
                 <h2 className="text-2xl font-semibold mb-4">Payment</h2>
                 <p className="text-gray-600 mb-4">Enter your payment details to confirm the booking. This is a simulated payment.</p>
                 <div className="space-y-4 max-w-md">
                     <input type="text" placeholder="Cardholder Name" className="p-2 border rounded w-full" />
                     <input type="text" placeholder="Card Number" className="p-2 border rounded w-full" />
                     <div className="grid grid-cols-2 gap-4">
                         <input type="text" placeholder="Expiry Date (MM/YY)" className="p-2 border rounded w-full" />
                         <input type="text" placeholder="CVC" className="p-2 border rounded w-full" />
                     </div>
                 </div>
            </div>
        )}

        <div className="mt-8 flex justify-between">
          <button onClick={handleBack} disabled={step === 1} className="bg-gray-300 text-gray-800 px-6 py-2 rounded-lg font-semibold hover:bg-gray-400 disabled:bg-gray-100 disabled:cursor-not-allowed">
            Back
          </button>
           {step < 4 ? (
                <button onClick={handleNext} className="bg-primary text-white px-6 py-2 rounded-lg font-semibold hover:bg-primary-dark">
                    Next
                </button>
            ) : (
                 <button onClick={handleBookingConfirm} className="bg-accent text-white px-6 py-2 rounded-lg font-semibold hover:bg-green-700">
                    Confirm & Pay
                </button>
            )}
        </div>
      </div>

      <div className="lg:col-span-1">
        <BookingSummary
          flight={flight}
          passengersCount={numPassengers}
          seats={seats}
          ancillary={ancillary}
          onPriceChange={setTotalPrice}
          isStudent={isStudent}
          isFirstTimeTraveler={isFirstTimeTraveler}
        />
      </div>
    </div>
  );
};

export default BookingPage;