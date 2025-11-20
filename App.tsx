import React from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Landing from './pages/Landing';
import Dashboard from './pages/Dashboard';
import CVGenerator from './pages/CVGenerator';
import Jobs from './pages/Jobs';

// Simple Auth Wrapper Mock
const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  // In a real app, check context. For demo, we allow access but assume login for specific paths if needed.
  const isAuthenticated = true; 
  return isAuthenticated ? <>{children}</> : <Navigate to="/login" />;
};

const App: React.FC = () => {
  return (
    <HashRouter>
      <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/login" element={<div className="p-20 text-center">Login Page Placeholder</div>} />
            <Route path="/register" element={<div className="p-20 text-center">Register Page Placeholder</div>} />
            
            {/* Protected Routes */}
            <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
            <Route path="/create" element={<ProtectedRoute><CVGenerator /></ProtectedRoute>} />
            <Route path="/jobs" element={<Jobs />} />
          </Routes>
        </main>
        
        <footer className="bg-white border-t border-slate-200 mt-20 py-12">
          <div className="max-w-7xl mx-auto px-4 text-center text-slate-500 text-sm">
            <p>&copy; 2024 CV Joven AI. Feito para impulsionar o futuro.</p>
          </div>
        </footer>
      </div>
    </HashRouter>
  );
};

export default App;