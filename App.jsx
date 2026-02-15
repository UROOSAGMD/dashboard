 import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'react-toastify/dist/ReactToastify.css';
import { ToastContainer } from 'react-toastify';

import Login from './components/Login';
import Signup from './components/Signup';
import Dashboard from './components/Dashboard';
import LostFound from './components/LostFound';
import Complaints from './components/Complaints';
import Volunteer from './components/Volunteer';

import logo from './assets/saylani-logo.png'; // correct relative path

function App() {
  return (
    <Router>
      <div className="container py-4 text-center">
        <img src={logo} alt="Saylani Logo" className="logo" /> {/* smaller & responsive */}
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/lost-found" element={<LostFound />} />
          <Route path="/complaints" element={<Complaints />} />
          <Route path="/volunteer" element={<Volunteer />} />
        </Routes>
        <ToastContainer position="top-right" autoClose={3000} />
      </div>
    </Router>
  );
}

export default App;