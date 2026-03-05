import { useState } from 'react'
import './App.css'
import Home from './pages/Home'
import { GlobalContext } from './store/Zustandstore';

function App() {
  const [count, setCount] = useState(0)

  const [dataset, setDataset] = useState([]);

  return (

    <GlobalContext.Provider
      value={{ dataset, setDataset }}
    >
      <nav>
        <Home />
      </nav>
      
    </GlobalContext.Provider>

  )
}

export default App
