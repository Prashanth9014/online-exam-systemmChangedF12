import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import AdminRegister from './pages/AdminRegister'
import './App.css'

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<AdminRegister />} />
        <Route path="/admin-register" element={<AdminRegister />} />
      </Routes>
    </Router>
  )
}

export default App
