import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

function ConcertList() {
  const [concerts, setConcerts] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:5000/api/concerts')
      .then(response => {
        setConcerts(response.data);
      })
      .catch(error => {
        console.error('There was an error fetching the concerts!', error);
      });
  }, []);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {concerts.map(concert => (
        <div key={concert.id} className="bg-white rounded-lg shadow-md overflow-hidden">
          <img src={concert.image} alt={concert.title} className="w-full h-48 object-cover" />
          <div className="p-4">
            <h2 className="text-xl font-bold mb-2">{concert.title}</h2>
            <p className="text-gray-700 mb-1">Artist: {concert.artist}</p>
            <p className="text-gray-700 mb-1">Date: {new Date(concert.date).toLocaleDateString()}</p>
            <p className="text-gray-700 mb-1">Venue: {concert.venue}</p>
            <p className="text-gray-700 mb-1">Price: Rp {concert.price.toLocaleString()}</p>
            <p className="text-gray-700 mb-4">Tickets Left: {concert.availableTickets} / {concert.totalTickets}</p>
            <Link to={`/concert/${concert.id}`} className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">View Details</Link>
          </div>
        </div>
      ))}
    </div>
  );
}

export default ConcertList;
