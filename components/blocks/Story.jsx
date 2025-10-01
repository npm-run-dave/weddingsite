import React from "react";
import { Heart } from "lucide-react";

export default function Story() {
  return (
    <section id="story" className="py-20 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="font-serif text-3xl md:text-4xl mb-3">Our Love Story</h2>
          <div className="w-24 h-0.5 bg-rose-300 mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="border-l-4 border-rose-300 pl-6">
              <h3 className="font-serif text-2xl mb-2">How We Met</h3>
              <p className="text-gray-700">
                We first crossed paths at a mutual friend's birthday party in the summer of 2018.
                Rie was immediately captivated by Rufa's smile, while Rufa couldn't help but
                notice Rie's infectious laugh. After several hours of conversation, we knew there
                was something special between us.
              </p>
            </div>

            <div className="border-l-4 border-rose-300 pl-6">
              <h3 className="font-serif text-2xl mb-2">Our First Date</h3>
              <p className="text-gray-700">
                A week later, we went on our first official date to a quaint Italian restaurant
                downtown. The evening was filled with laughter, stories, and a shared love for
                travel and good food. We stayed until closing time, not wanting the night to end.
              </p>
            </div>

            <div className="border-l-4 border-rose-300 pl-6">
              <h3 className="font-serif text-2xl mb-2">The Proposal</h3>
              <p className="text-gray-700">
                On a crisp autumn day in Central Park, after three wonderful years together,
                Rie got down on one knee beside the lake at sunset. With the city skyline as a
                backdrop, he asked Rufa to spend forever with him. Through happy tears, she said yes!
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="overflow-hidden rounded-lg">
              <img
                src="/images/1.png"
                alt="Couple at the beach"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="overflow-hidden rounded-lg mt-8">
              <img
                src="/images/2.jpg"
                alt="Couple hiking"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="overflow-hidden rounded-lg">
              <img
                src="/images/3.jpg"
                alt="Proposal moment"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="overflow-hidden rounded-lg mt-8">
              <div className="bg-rose-100 w-full h-full flex items-center justify-center">
                <Heart className="h-12 w-12 text-rose-400" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
