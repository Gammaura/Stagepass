import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams, Link } from 'react-router-dom';

function ConcertDetail() {
  const { id } = useParams();
  const [concert, setConcert] = useState(null);

  useEffect(() => {
    axios.get(`http://localhost:5000/api/concerts/${id}`)
      .then(response => {
        setConcert(response.data);
      })
      .catch(error => {
        console.error('There was an error fetching the concert details!', error);
      });
  }, [id]);

  if (!concert) {
    return <div className="text-center text-lg">Loading concert details...</div>;
  }

  return (
    <div className="bg-white p-6 rounded-lg shadow-md max-w-2xl mx-auto">
      <img src={concert.image} alt={concert.title} className="w-full h-64 object-cover rounded-md mb-4" />
      <h1 className="text-3xl font-bold mb-2">{concert.title}</h1>
      <p className="text-gray-700 mb-1"><strong>Artist:</strong> {concert.artist}</p>
      <p className="text-gray-700 mb-1"><strong>Date:</strong> {new Date(concert.date).toLocaleDateString()}</p>
      <p className="text-gray-700 mb-1"><strong>Venue:</strong> {concert.venue}</p>
      <p className="text-gray-700 mb-1"><strong>Price:</strong> Rp {concert.price.toLocaleString()}</p>
      <p className="text-gray-700 mb-4"><strong>Tickets Left:</strong> {concert.availableTickets} / {concert.totalTickets}</p>
      <Link
        to={`/book/${concert.id}`}
        className="bg-green-500 text-white px-6 py-3 rounded-md hover:bg-green-600 mr-2"
      >
        Book Tickets
      </Link>
      <Link
        to="/"
        className="bg-gray-400 text-white px-6 py-3 rounded-md hover:bg-gray-500"
      >
        Back to Concerts
      </Link>
    </div>
  );
}

export default ConcertDetail;
