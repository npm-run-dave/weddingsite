import React from "react";
import { MapPin, Clock, Glasses } from "lucide-react";

export default function Events() {
  return (
    <section id="events" className="py-20 bg-[#fcfaf7]">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="font-serif text-3xl md:text-4xl mb-3">Wedding Events</h2>
          <div className="w-24 h-0.5 bg-rose-300 mx-auto"></div>
          <p className="mt-6 text-gray-700 max-w-2xl mx-auto">
            We're excited to celebrate our special day with you. Here's what to
            expect.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          <div className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition-shadow">
            <div className="bg-rose-50 w-16 h-16 rounded-full flex items-center justify-center mb-6 mx-auto">
              <Clock className="h-8 w-8 text-rose-400" />
            </div>
            <h3 className="font-serif text-2xl text-center mb-4">The Ceremony</h3>
            <div className="space-y-4 text-center">
              <p className="flex items-center justify-center">
                <Clock className="h-5 w-5 text-rose-400 mr-2" />
                <span>3:00 PM - 4:30 PM</span>
              </p>
              <p className="flex items-center justify-center">
                <MapPin className="h-5 w-5 text-rose-400 mr-2" />
                <span>Guba Parish Church, Cebu City</span>
              </p>
              <p className="text-gray-700 mt-4">
                Join us as we exchange vows in the beautiful garden pavilion.
                The ceremony will be followed by cocktail hour on the terrace.
              </p>
              <div className="mt-6">
                <a
                  href="https://www.google.com/maps/place/Guba+Parish+Church/data=!4m2!3m1!1s0x0:0x359a7e987052b777?sa=X&ved=1t:2428&ictx=111"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block px-6 py-2 border border-rose-400 text-rose-400 hover:bg-rose-400 hover:text-white transition-colors duration-300 rounded-md"
                >
                  View Map
                </a>
              </div>
            </div>
          </div>

          <div className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition-shadow">
            <div className="bg-rose-50 w-16 h-16 rounded-full flex items-center justify-center mb-6 mx-auto">
              <Glasses className="h-8 w-8 text-rose-400" />
            </div>
            <h3 className="font-serif text-2xl text-center mb-4">The Reception</h3>
            <div className="space-y-4 text-center">
              <p className="flex items-center justify-center">
                <Clock className="h-5 w-5 text-rose-400 mr-2" />
                <span>5:00 PM - 11:00 PM</span>
              </p>
              <p className="flex items-center justify-center">
                <MapPin className="h-5 w-5 text-rose-400 mr-2" />
                <span>Mabini Sky View Cebu City</span>
              </p>
              <p className="text-gray-700 mt-4">
                Dinner, dancing, and celebration will follow in the elegant
                Grand Ballroom. Cocktail attire is requested. Open bar and full
                dinner service will be provided.
              </p>
              <div className="mt-6">
                <div className="inline-block px-6 py-2 bg-gray-100 text-gray-700 rounded-md">
                  Dress Code: Cocktail Attire
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Accommodations */}
        <div className="mt-16 bg-white p-8 rounded-lg shadow-lg max-w-2xl mx-auto">
          <h3 className="font-serif text-2xl text-center mb-4">Accommodations</h3>
          <p className="text-gray-700 text-center mb-6">
            We've arranged special rates at these nearby hotels for our wedding guests.
          </p>
          <div className="space-y-4">
            <div className="border-b pb-4">
              <h4 className="font-medium">The Grand Hotel</h4>
              <p className="text-sm text-gray-600">
                5 minute drive from venue • Use code "RIERUFA" for 15% discount
              </p>
            </div>
            <div className="border-b pb-4">
              <h4 className="font-medium">Riverside Inn</h4>
              <p className="text-sm text-gray-600">
                10 minute drive from venue • Use code "RR2025" for 10% discount
              </p>
            </div>
            <div>
              <h4 className="font-medium">City View Suites</h4>
              <p className="text-sm text-gray-600">
                15 minute drive from venue • Use code "RIEANDRUFA" for special rate
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
