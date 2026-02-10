import React from 'react';

const Carousel = () => {
  const slides = [
    {
      id: 1,
      title: "Exciting Events Await",
      description: "Discover amazing events happening near you",
      image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    },
    {
      id: 2,
      title: "Music Concerts",
      description: "Experience live music like never before",
      image: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    },
  ];

  return (
    <div className="w-full h-64 md:h-96 bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center">
      <div className="text-center text-white">
        <h2 className="text-2xl md:text-4xl font-bold mb-4">EventHub Carousel</h2>
        <p className="text-lg">Temporary Carousel - Install swiper to get full functionality</p>
        <div className="mt-4 flex space-x-2 justify-center">
          {slides.map(slide => (
            <div key={slide.id} className="w-4 h-4 rounded-full bg-white opacity-50"></div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Carousel;