import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { AuthProvider } from './context/AuthContext';

// Layout & helper components
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import MascotWidget from './components/MascotWidget';
import ProtectedRoute from './components/ProtectedRoute';

// Public pages
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import ServiceDetail from './pages/ServiceDetail';
import Portfolio from './pages/Portfolio';
import ProjectDetail from './pages/ProjectDetail';
import Certifications from './pages/Certifications';
import Machinery from './pages/Machinery';
import Team from './pages/Team';
import Careers from './pages/Careers';
import Blog from './pages/Blog';
import BlogDetail from './pages/BlogDetail';
import Contact from './pages/Contact';
import Login from './pages/Login';

// Administrative panel
import AdminDashboard from './pages/AdminDashboard';

// Create a React Query client
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
    },
  },
});

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <Router>
          <div className="flex flex-col min-h-screen bg-transparent font-sans text-gray-700">
            {/* Header Navigation */}
            <Navbar />
            
            {/* Page Workspaces */}
            <main className="flex-grow">
              <Routes>
                {/* Public Website */}
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/services" element={<Services />} />
                <Route path="/services/:slug" element={<ServiceDetail />} />
                <Route path="/projects" element={<Portfolio />} />
                <Route path="/projects/:slug" element={<ProjectDetail />} />
                <Route path="/certifications" element={<Certifications />} />
                <Route path="/machinery" element={<Machinery />} />
                <Route path="/team" element={<Team />} />
                <Route path="/careers" element={<Careers />} />
                <Route path="/blog" element={<Blog />} />
                <Route path="/blog/:slug" element={<BlogDetail />} />
                <Route path="/contact" element={<Contact />} />
                
                {/* Administrative authentication */}
                <Route path="/login" element={<Login />} />
                
                {/* Protected Administrative Dashboard Workspace */}
                <Route
                  path="/admin"
                  element={
                    <ProtectedRoute>
                      <AdminDashboard />
                    </ProtectedRoute>
                  }
                />
              </Routes>
            </main>

            {/* Structured Footer */}
            <Footer />

            {/* Floating helper widget mascot */}
            <MascotWidget />
          </div>
        </Router>
      </AuthProvider>
    </QueryClientProvider>
  );
}

export default App;
