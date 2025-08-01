import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import PackagingRecommender from './pages/PackagingRecommender';
import VisionScanner from './pages/VisionScanner';
import ReverseLogistics from './pages/ReverseLogistics';
import TrashGPT from './pages/TrashGPT';
import EcoPointsDashboard from './pages/EcoPointsDashboard';
import PackagingSimulator from './pages/PackagingSimulator';
import ReviewAnalyzer from './pages/ReviewAnalyzer';
import EcoShop from './pages/EcoShop';
import AdminDashboard from './pages/AdminDashboard';

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<PackagingRecommender />} />
          <Route path="/scanner" element={<VisionScanner />} />
          <Route path="/logistics" element={<ReverseLogistics />} />
          <Route path="/chatbot" element={<TrashGPT />} />
          <Route path="/dashboard" element={<EcoPointsDashboard />} />
          <Route path="/simulator" element={<PackagingSimulator />} />
          <Route path="/analyzer" element={<ReviewAnalyzer />} />
          <Route path="/shop" element={<EcoShop />} />
          <Route path="/admin" element={<AdminDashboard />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;