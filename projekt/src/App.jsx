import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { QueryClient, QueryClientProvider, } from '@tanstack/react-query'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.scss'
import Home from './view/home/home'
import Layout from './componet/layout'
import Settinges from './view/settinges/settinges'
import Popular from './view/popular/popular'
import { ReactQueryDevtools } from "@tanstack/react-query-devtools"
import Archive from './view/archive/archive'




function App() {
  const queryClient = new QueryClient();

  return (
    <>
      <QueryClientProvider client={queryClient} >
        <BrowserRouter>
          <Routes>
            <Route element={<Layout />}>
              <Route path='/' element={<Home />} />
              <Route path='/Archive' element={<Archive />} />
              <Route path='/popular' element={<Popular />} />
              <Route path='/settinges' element={<Settinges />} />
            </Route>
          </Routes>
        </BrowserRouter>
        <ReactQueryDevtools />
      </QueryClientProvider>
    </>
  )
}

export default App
