import React from 'react';
import { useLocation, Link } from 'react-router-dom';
import { BookingDetails } from '../types';

const ConfirmationPage: React.FC = () => {
    const location = useLocation();
    const { bookingDetails }: { bookingDetails: BookingDetails } = location.state || {};
    
    if (!bookingDetails) {
        return (
            <div className="text-center p-8 bg-white rounded-lg shadow-lg">
                <h1 className="text-2xl font-bold text-red-500">Booking details not found.</h1>
                <p className="mt-2">Something went wrong. Please return to the homepage.</p>
                <Link to="/" className="mt-4 inline-block bg-primary text-white px-6 py-2 rounded-lg font-semibold hover:bg-primary-dark">
                    Go Home
                </Link>
            </div>
        );
    }

    const { flight, passengers, seats, totalPrice, isStudent } = bookingDetails;
    const bookingReference = Math.random().toString(36).substring(2, 8).toUpperCase();

    return (
        <div className="max-w-3xl mx-auto bg-white p-8 rounded-lg shadow-2xl">
            <div className="text-center border-b pb-6 mb-6">
                 <div className="w-16 h-16 bg-accent rounded-full mx-auto flex items-center justify-center mb-4">
                    <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                 </div>
                <h1 className="text-3xl font-bold text-dark-gray">Booking Confirmed!</h1>
                <p className="text-gray-600 mt-2">Your booking reference is <span className="font-bold text-primary">{bookingReference}</span></p>
                {isStudent && <p className="text-sm text-accent font-semibold">Student discount was successfully applied.</p>}
                <p className="text-sm text-gray-500">A confirmation email has been sent to you.</p>
            </div>
            
            <div className="mb-6">
                <h2 className="text-xl font-semibold mb-2">Flight Details</h2>
                <div className="p-4 bg-light-gray rounded-lg">
                    <p><strong>{flight.departure_airport.iata_code} to {flight.arrival_airport.iata_code}</strong> on {new Date(flight.departure_datetime).toLocaleDateString()}</p>
                    <p>{flight.airline.name} - Flight {flight.flight_number}</p>
                </div>
            </div>

            <div className="mb-6">
                <h2 className="text-xl font-semibold mb-2">Passengers</h2>
                 <ul className="list-disc list-inside bg-light-gray p-4 rounded-lg">
                    {passengers.map(p => (
                        <li key={p.id}>{p.firstName} {p.lastName} (Seat: {seats[p.id] || 'N/A'})</li>
                    ))}
                </ul>
            </div>

            <div className="text-right text-2xl font-bold">
                Total Paid: ${totalPrice.toFixed(2)}
            </div>

            <div className="text-center mt-8">
                <Link to="/" className="bg-primary text-white px-8 py-3 rounded-lg font-semibold hover:bg-primary-dark transition-colors">
                    Book Another Flight
                </Link>
            </div>
        </div>
    );
};

export default ConfirmationPage;