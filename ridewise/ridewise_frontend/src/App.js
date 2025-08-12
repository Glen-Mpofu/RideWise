import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Login from './components/Login';
import Register from './components/Register';
import Home from './components/Home';
import CompareRides from './components/CompareRides';
import CompareDeliveries from './components/CompareDeliveries';

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/home" element={<Home />} />
        <Route path="/compare-rides" element={<CompareRides />} />
        <Route path="/compare-deliveries" element={<CompareDeliveries />} />
        <Route path="/" element={<Login />} />
        </Routes>
    </BrowserRouter>
  );
};

export default App;


