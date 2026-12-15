import { BrowserRouter, Routes, Route, Navigate, useOutletContext } from 'react-router'
import './App.css'
import Layout from './components/layout/Layout'
import Exercises from './pages/exercises/Exercises'
import Stats from './pages/stats/Stats'
import Home from './pages/home/Home'
import Login from './pages/login/Login'
import Register from './pages/register/Register'
import Admin from './pages/admin/Admin'
import Error from "./components/error/Error"

function AdminRoute(){
  const { role } = useOutletContext();
  return role === "ADMIN" ? <Admin /> : <Navigate to="/" replace />
}

function App() {

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout/>}>
            <Route path='/' element={<Home />}></Route>
            <Route path="/exercises" element={<Exercises />}></Route>
            <Route path="/stats" element={<Stats />}></Route>
            <Route path='/login' element={<Login />}></Route>
            <Route path='/register' element={<Register />}></Route>
            <Route path="/admin" element={<AdminRoute />}></Route>
          </Route>
          <Route path='*' element={<Error code={404}
                                            title="Page not found"
                                            message="The page you are searching for doesn't exist"
                                            fullPage={true}/>}></Route>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
