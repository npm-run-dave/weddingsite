import { ChevronDown } from "lucide-react";

export default function Banner() {
  return (
    <div className="relative w-full h-screen overflow-hidden flex items-center justify-center">
      <div className="video-background">
        <div className="video-foreground">
          <iframe
            src="https://www.youtube.com/embed/dqwu8fuihzY?autoplay=1&mute=1&loop=1&playlist=dqwu8fuihzY&controls=0&modestbranding=1&rel=0&showinfo=0&playsinline=1&background=1"
            title="Rie & Rufa Wedding"
            frameBorder="0"
            allow="autoplay; fullscreen"
            allowFullScreen
          ></iframe>
        </div>
      </div>

  
      <div className="absolute inset-0 bg-black/50 z-10"></div>

      <div className="relative z-20 text-center text-white px-4">
        <p className="text-lg md:text-xl mb-2 font-light">We're getting married</p>
        <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl mb-6">Rie & Rufa</h1>
        <p className="text-xl md:text-2xl mb-8">Sep 20, 2025</p>

        <div className="w-24 h-0.5 bg-rose-300 mx-auto"></div>

        <p className="mt-8 text-lg md:text-xl font-light">
          Mabini Sky View • Cebu City
        </p>
      </div>

      <a
        href="#rsvp"
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 animate-bounce"
        aria-label="Scroll to RSVP"
      >
        <ChevronDown className="w-10 h-10 text-white opacity-80 hover:opacity-100 transition" />
      </a>
    </div>
  );
}