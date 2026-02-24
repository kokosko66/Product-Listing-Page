import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Header from './Components/Header.jsx'
import Watches from './pages/Watches.jsx'
import Rings from './pages/Rings.jsx'
import Footer from './Components/Footer.jsx'
import './App.css'

function App() {
  return (
    <Router>
      <div className="app">
        <Header />
        <Routes>
          <Route path="/" element={<Watches />} />
          <Route path="/rings" element={<Rings />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  )
}

export default App
