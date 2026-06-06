import React from 'react';
import { useParams, Link } from 'react-router-dom';

function ConfirmationPage() {
  const { bookingCode } = useParams();

  return (
    <div className="bg-white p-6 rounded-lg shadow-md max-w-md mx-auto text-center">
      <h1 className="text-3xl font-bold mb-4 text-green-600">Booking Confirmed!</h1>
      <p className="text-lg mb-2">Your booking has been successfully processed.</p>
      <p className="text-xl font-semibold mb-6">Your Booking Code: <span className="text-blue-600">{bookingCode}</span></p>
      <p className="mb-4">Please keep this code for your reference.</p>
      <Link
        to="/"
        className="bg-blue-500 text-white px-6 py-3 rounded-md hover:bg-blue-600 inline-block"
      >
        Back to Home
      </Link>
    </div>
  );
}

export default ConfirmationPage;
