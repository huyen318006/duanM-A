import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import DealListing from './pages/DealListing';
import DealDetail from './pages/DealDetail';
import AuthPage from './pages/AuthPage';
import Dashboard from './pages/Dashboard';
import DealSubmission from './pages/DealSubmission';
import KYCVerify from './pages/KYCVerify';
import Messages from './pages/Messages';
import DataRoom from './pages/DataRoom';
import Navbar from './components/common/Navbar';

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export default function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/deals" element={<DealListing />} />
        <Route path="/deals/:id" element={<DealDetail />} />
        <Route path="/login" element={<AuthPage mode="login" />} />
        <Route path="/register" element={<AuthPage mode="register" />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/sell" element={<DealSubmission />} />
        <Route path="/kyc" element={<KYCVerify />} />
        <Route path="/messages" element={<Messages />} />
        <Route path="/dataroom" element={<DataRoom />} />
        {/* Aditional routes will be added here */}
      </Routes>
    </Router>
  );
}
