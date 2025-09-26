import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Dashboard } from './components/Dashboard';
import { MobileReportingApp } from './components/MobileReportingApp';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/mobile-app-demo" element={<MobileReportingApp />} />
      </Routes>
    </Router>
  );
}

export default App;