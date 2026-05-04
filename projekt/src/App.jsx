import { BrowserRouter, Route, Routes } from 'react-router-dom'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.scss'
import Home from './view/home/home'

function App() {


  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Home />} />
          {/* <Route path='/Archive' element={<Archive />} />
          <Route path='/Popular' element={<Popular />} />
          <Route path='/settinges' element={<Settinges />} /> */}
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
