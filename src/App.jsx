import { BrowserRouter, Routes, Route } from 'react-router'
import './App.css'
import Layout from './components/Layout'
import Exercises from './components/Exercises'
import Stats from './components/stats'
import Api from './components/Api'
import Home from './components/Home'

function App() {

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout/>}>
            <Route path='/' element={<Home />}></Route>
            <Route path="/exercises" element={<Exercises />}></Route>
            <Route path="/stats" element={<Stats />}></Route>
            <Route path="/api" element={<Api />}></Route>
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
