import React from "react";
import { Link } from "react-router-dom";

const destinations = [
  {
    name: "Jaipur",
    description: "Historic palaces, vibrant markets",
    image: "/images/roamly_crm_logo.png"
  },
  {
    name: "Manali",
    description: "Snow resorts, mountain trekking",
    image: "/images/roamly_crm_logo.png"
  },
  {
    name: "Goa",
    description: "Beaches, nightlife, spice plantations",
    image: "/images/roamly_crm_logo.png"
  },
  {
    name: "Andaman Islands",
    description: "Scuba diving, coral reefs",
    image: "/images/roamly_crm_logo.png"
  },
];

const Destinations = () => (
  <div className="p-1 md:mt-0 md:p-10 min-h-screen">
    <h2 className="text-2xl mt-20 md:mt-0 md:text-3xl text-center font-normal text-gray-800 md:text-start mb-8">
      Destinations
    </h2>

    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
      {destinations.map((place, index) => (
        <div
          key={index}
          className="bg-white rounded-2xl shadow hover:shadow-lg transition overflow-hidden flex flex-col"
        >
          <img
            src={place.image}
            alt={place.name}
            className="w-full h-48 sm:h-56 object-cover"
          />
          <div className="p-5 flex flex-col flex-1">
            <h3 className="text-xl font-semibold text-gray-800">{place.name}</h3>
            <p className="text-gray-600 mt-2 flex-1">{place.description}</p>
            <Link to="/crm/admin/analytics" className="mt-4">
              <button className="w-full md:w-auto px-4 py-2 bg-yellow-600 text-white text-sm rounded-lg hover:bg-yellow-700 transition">
                Analytics
              </button>
            </Link>
          </div>
        </div>
      ))}
    </div>
  </div>
);

export default Destinations;