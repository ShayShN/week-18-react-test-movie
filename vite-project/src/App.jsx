import './App.css'
import Home from './pages/Home'
import Seats from './pages/Seats'
import Details from './pages/Details'
import { Routes, Route } from 'react-router-dom'

function App() {

  return (
    <div>
      
        <Routes>
          <Route path='/' element={<Home />}></Route>
          <Route path='/seats' element={<Seats />}></Route>
           <Route path='/details' element={<Details />}></Route>
        </Routes>
      
    </div>

  )
}

export default App