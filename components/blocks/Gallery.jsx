"use client";
import React, { useState, useEffect } from "react";
import { X } from "lucide-react";

export default function Gallery() {
  const [currentIndex, setCurrentIndex] = useState(null);
  const [progress, setProgress] = useState(0);

  const images = [
    {
      src: "/images/4.jpg",
      alt: "Couple holding hands",
    },
    {
      src: "/images/5.jpg",
      alt: "Couple at sunset",
    },
    {
      src: "/images/6.jpg",
      alt: "Couple in the park",
    },
    {
      src: "/images/7.jpg",
      alt: "Engagement photo",
    },
    {
      src: "/images/8.jpg",
      alt: "Couple laughing",
    },
    {
      src: "/images/9.jpg",
      alt: "Wedding rings",
    },
  ];

  useEffect(() => {
    if (currentIndex !== null) {
      setProgress(0);
      const interval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            if (currentIndex < images.length - 1) {
              setCurrentIndex((i) => i + 1);
              return 0;
            } else {
              setCurrentIndex(null); 
              return 100;
            }
          }
          return prev + 2; 
        });
      }, 100);
      return () => clearInterval(interval);
    }
  }, [currentIndex]);

  return (
    <section id="gallery" className="py-[20px] bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="font-serif text-3xl md:text-4xl mb-3">Our Gallery</h2>
          <div className="w-24 h-0.5 bg-rose-300 mx-auto"></div>
          <p className="mt-6 text-gray-700 max-w-2xl mx-auto">
            A collection of our favorite moments together.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {images.map((image, index) => (
            <div
              key={index}
              className="overflow-hidden rounded-lg cursor-pointer shadow-md hover:shadow-lg transition"
              onClick={() => setCurrentIndex(index)}
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-64 object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
          ))}
        </div>

        {currentIndex !== null && (
          <div className="fixed inset-0 bg-black bg-opacity-95 z-50 flex items-center justify-center">
                <div className="absolute top-4 left-0 right-0 flex space-x-2 px-6">
              {images.map((_, i) => (
                <div key={i} className="h-1 flex-1 bg-gray-700 rounded overflow-hidden">
                  <div
                    className="h-1 bg-rose-400 rounded"
                    style={{
                      width:
                        i < currentIndex
                          ? "100%"
                          : i === currentIndex
                          ? `${progress}%`
                          : "0%",
                      transition: i === currentIndex ? "width 0.1s linear" : "none",
                    }}
                  ></div>
                </div>
              ))}
            </div>

            <button
              className="absolute top-[40px] right-[20px] text-white hover:scale-110 transition cursor-pointer"
              onClick={() => setCurrentIndex(null)}
            >
              <X className="h-8 w-8" />
            </button>

            <img
              src={images[currentIndex].src}
              alt={images[currentIndex].alt}
              className="max-w-full max-h-[85vh] object-contain rounded-xl shadow-lg"
            />
          </div>
        )}
      </div>
       <div className="relative w-full h-[320px] pt-[40px]">
        <img
          src="/images/10.jpg" 
          alt="Wedding Flowers"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 flex items-center justify-center ">
          <button className="px-6 py-2 border border-white rounded-lg hover:bg-white hover:text-black transition text-white cursor-pointer">
            Show More Images
          </button>
        </div>
      </div>
    </section>
  );
}
