/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Header, Footer } from './components/Layout';
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import SignUp from './pages/SignUp';
import Doctors from './pages/Doctors';
import Clinics from './pages/Clinics';
import ClinicProfile from './pages/ClinicProfile';
import Booking from './pages/Booking';
import Confirmation from './pages/Confirmation';
import Search from './pages/Search';
import UserProfile from './pages/UserProfile';
import DoctorDashboard from './pages/DoctorDashboard';
import ClinicDashboard from './pages/ClinicDashboard';
import Chat from './pages/Chat';
import PatientDashboard from '@patient/pages/PatientDashboard';
import { ChatBot } from './components/ChatBot';

export default function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col bg-background-light text-slate-900">
        <Header />
        <div className="flex-grow">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<SignUp />} />
            <Route path="/patient" element={<PatientDashboard />} />
            <Route path="/doctors" element={<Doctors />} />
            <Route path="/clinics" element={<Clinics />} />
            <Route path="/clinics/:id" element={<ClinicProfile />} />
            <Route path="/booking/:id" element={<Booking />} />
            <Route path="/confirmation" element={<Confirmation />} />
            <Route path="/search" element={<Search />} />
            <Route path="/profile" element={<UserProfile />} />
            <Route path="/chat" element={<Chat />} />
            <Route path="/doctor-dashboard" element={<DoctorDashboard />} />
            <Route path="/clinic-dashboard" element={<ClinicDashboard />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
        <Footer />
        <ChatBot />
      </div>
    </Router>
  );
}
