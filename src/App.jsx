import { BrowserRouter, Routes, Route } from 'react-router'
import './App.css'
import Layout from './pages/layout/Layout'
import Exercises from './components/exercises/Exercises'
import Stats from './components/stats/Stats'
import Home from './components/home/Home'

function App() {

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout/>}>
            <Route path='/' element={<Home />}></Route>
            <Route path="/exercises" element={<Exercises />}></Route>
            <Route path="/stats" element={<Stats />}></Route>
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
