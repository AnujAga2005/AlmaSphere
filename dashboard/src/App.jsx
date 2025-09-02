
import './App.css'
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import DashBoard from './pages/DashBoard.jsx'
import Donations from "./pages/Donations.jsx";
import Events from "./pages/Events.jsx";
import Directory from "./pages/Directory.jsx";
import Mentorship from "./pages/Mentorship.jsx";
import HomePage from './pages/homePage/HomePage.jsx';
import AdminPortal from './components/AdminPortal.jsx';
function App() {


  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/dashboard" element={<DashBoard />} />
        <Route path="/donations" element={<Donations />} />
        <Route path="/events" element={<Events />} />
        <Route path="/directory" element={<Directory />} />
        <Route path="/mentorship" element={<Mentorship />} />
        <Route path="/admin-portal" element={<AdminPortal />} />
      </Routes>
    </Router>
  )
}

export default App
