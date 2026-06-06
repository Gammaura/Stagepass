import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import ConcertList from './components/ConcertList';
import ConcertDetail from './components/ConcertDetail';
import BookingForm from './components/BookingForm';
import ConfirmationPage from './components/ConfirmationPage';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-100 font-sans">
        <header className="bg-blue-600 text-white p-4 shadow-md">
          <h1 className="text-3xl font-bold text-center">StagePass Concerts</h1>
        </header>
        <main className="container mx-auto p-4">
          <Routes>
            <Route path="/" element={<ConcertList />} />
            <Route path="/concert/:id" element={<ConcertDetail />} />
            <Route path="/book/:id" element={<BookingForm />} />
            <Route path="/confirmation/:bookingCode" element={<ConfirmationPage />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
