import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import PrivateRoute from './components/PrivateRoute';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import EventDetails from './pages/EventDetails';
import MyTickets from './pages/MyTickets';
import OrganizerDashboard from './pages/OrganizerDashboard';
import Login from './pages/Login';
import Signup from './pages/Signup';
import TicketQR from './pages/TicketQR';
import Carousel from './components/Carousel';  // NO .jsx
import Footer from './components/Footer';      // NO .jsx
import './App.css';

function App() {
  return (
    <Router>
      <AuthProvider>
        <div className="min-h-screen bg-gray-50 flex flex-col">
          <Navbar />
          <div className="flex-grow">
            <Routes>
              <Route 
                path="/" 
                element={
                  <>
                    <Carousel />
                    <Home />
                  </>
                } 
              />
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />
              <Route path="/event/:id" element={<EventDetails />} />
              <Route path="/ticket/:ticketId" element={<TicketQR />} />
              <Route path="/my-tickets" element={<PrivateRoute><MyTickets /></PrivateRoute>} />
              <Route path="/organizer" element={<PrivateRoute><OrganizerDashboard /></PrivateRoute>} />
            </Routes>
          </div>
          <Footer />
        </div>
      </AuthProvider>
    </Router>
  );
}

export default App;