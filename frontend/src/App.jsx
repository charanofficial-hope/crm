import { BrowserRouter, Navigate, Routes, Route } from 'react-router-dom'
import Navbar from './Components/Navbar.jsx'
import Home from './Pages/Home.jsx'
import Login from './Pages/Login.jsx'
import Registration from './Pages/Registration.jsx'
import Contacts from './Pages/Contacts.jsx'
import { useAuth } from './Context/authContext.js'
import './App.css'

function ProtectedRoute({ children }) {
  const { auth } = useAuth()
  return auth ? children : <Navigate to="/login" replace />
}

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Registration />} />
        <Route path="/registration" element={<Registration />} />
        <Route
          path="/contacts"
          element={(
            <ProtectedRoute>
              <Contacts />
            </ProtectedRoute>
          )}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;