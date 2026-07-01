import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ChatWidget from './components/ChatWidget';
import { useTheme } from './context/ThemeContext.tsx';

// Import Pages
import Home from './pages/Home';
import CRMSolution from './pages/CRMSolution';
import BillingManagement from './pages/BillingManagement';
import AIChatbot from './pages/AIChatbot';
import Pricing from './pages/Pricing';
import About from './pages/About';
import Contact from './pages/Contact';
import Blog from './pages/Blog';
import HelpCenter from './pages/HelpCenter';
import Login from './pages/Login';
import Register from './pages/Register';

// Import Dashboard Components
import DashboardLayout from './dashboard/DashboardLayout';
import CRMModule from './dashboard/CRMModule';
import BillingModule from './dashboard/BillingModule';
import AIChatbotModule from './dashboard/AIChatbotModule';
import AdminPanel from './dashboard/AdminPanel';

export default function App() {
  const { toggleTheme, isDark } = useTheme();

  return (
    <Router>
      <div className="flex flex-col min-h-screen bg-background text-text-main">
        <Navbar darkMode={isDark} toggleDarkMode={toggleTheme} />
        
        <main className="flex-grow">
          <Routes>
            {/* Marketing Pages */}
            <Route path="/" element={<Home />} />
            <Route path="/crm" element={<CRMSolution />} />
            <Route path="/billing" element={<BillingManagement />} />
            <Route path="/chatbot" element={<AIChatbot />} />
            <Route path="/pricing" element={<Pricing />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/help" element={<HelpCenter />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            {/* Dashboard Routes */}
            <Route path="/dashboard" element={<DashboardLayout />}>
              <Route index element={<Navigate to="/dashboard/crm" replace />} />
              <Route path="crm" element={<CRMModule />} />
              <Route path="billing" element={<BillingModule />} />
              <Route path="chatbot" element={<AIChatbotModule />} />
              <Route path="admin" element={<AdminPanel />} />
            </Route>
            
            {/* Fallback */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        
        <Footer />
        <ChatWidget />
      </div>
    </Router>
  );
}
