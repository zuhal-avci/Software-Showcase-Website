import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
import SignInPage from './pages/SignInPage';
import SignUpPage from './pages/SignUpPage';
import ProjectDetailPage from './pages/ProjectDetailPage';
import ForgotPasswordPage from './pages/ForgotPasswordPage';
import ResetPasswordPage from './pages/ResetPasswordPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import ReferencesPage from './pages/ReferencesPage';
import DocumentsPage from './pages/DocumentsPage';
import RegulationsPage from './pages/RegulationsPage';

import './App.css';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <Router>
      <Navbar isLoggedIn={isLoggedIn} setIsLoggedIn={setIsLoggedIn} />
      <main>
        <Routes>
          {}
          <Route path="/" element={<HomePage />} />
          <Route path="/signin" element={<SignInPage setIsLoggedIn={setIsLoggedIn} />} />
          <Route path="/signup" element={<SignUpPage />} />
          <Route path="/projects/:projectId" element={<ProjectDetailPage isLoggedIn={isLoggedIn} />} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />
          <Route path="/reset-password" element={<ResetPasswordPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/references" element={<ReferencesPage />} />


          {}
          {}
          <Route path="/standartlar" element={<DocumentsPage isLoggedIn={isLoggedIn} />} />
          <Route path="/yonetmelikler" element={<RegulationsPage isLoggedIn={isLoggedIn} />} />

        </Routes>
      </main>
    </Router>
  );
}

export default App;
