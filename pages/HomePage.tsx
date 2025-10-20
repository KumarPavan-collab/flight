
import React from 'react';
import FlightSearchForm from '../components/specific/FlightSearchForm';

const HomePage: React.FC = () => {
  return (
    <div className="relative -mt-8">
      <div className="h-96 bg-cover bg-center rounded-lg shadow-lg" style={{ backgroundImage: `url('https://picsum.photos/1280/400?image=1018')` }}>
        <div className="absolute inset-0 bg-black bg-opacity-40 rounded-lg flex items-center justify-center">
          <div className="text-center text-white">
            <h1 className="text-5xl font-bold mb-2">Find Your Next Adventure</h1>
            <p className="text-xl">Book your flight with AeroBook AI</p>
          </div>
        </div>
      </div>
      <div className="relative px-4 -mt-20">
        <FlightSearchForm />
      </div>

       <section id="features" className="mt-16 text-center">
         <h2 className="text-3xl font-bold mb-8">Why Book With Us?</h2>
         <div className="grid md:grid-cols-3 gap-8">
           <div className="bg-white p-6 rounded-lg shadow">
             <h3 className="text-xl font-semibold text-primary mb-2">AI-Powered Deals</h3>
             <p>Our AI finds the best dates to fly, saving you money and time.</p>
           </div>
           <div className="bg-white p-6 rounded-lg shadow">
             <h3 className="text-xl font-semibold text-primary mb-2">Seamless Booking</h3>
             <p>A simple, clean interface from search to seat selection.</p>
           </div>
           <div className="bg-white p-6 rounded-lg shadow">
             <h3 className="text-xl font-semibold text-primary mb-2">24/7 Support</h3>
             <p>Our customer support is always here to help you with your journey.</p>
           </div>
         </div>
       </section>
    </div>
  );
};

export default HomePage;
