import { Outlet } from "react-router";
import { useState } from "react";
import Menu from "../menu/Menu";
import styles from './Layout.module.css'

function getRoleFromToken(){
    const token = localStorage.getItem("token");

    if (!token){
      return null;
    }

    try {
      const payload = JSON.parse(atob(token.split(".")[1]));
      return payload.role;
    } catch {
      return null;
    }
  }

function Layout () {
  const [selectedExercise, setSelectedExercise] = useState(null)
  const [isLoggedIn, setIsLoggedIn] = useState(() => Boolean(localStorage.getItem("token")));
  const [role, setRole] = useState(getRoleFromToken);

  function submitLogout(){
    localStorage.removeItem("token");
    setIsLoggedIn(false);
    setRole(null);
  }

    return (
        <div className={styles.layoutContainer}>
            <Menu setSelectedExercise={setSelectedExercise} isLoggedIn={isLoggedIn} submitLogout={submitLogout} role={role}/>
            <Outlet context={{selectedExercise, setSelectedExercise, setIsLoggedIn, role, setRole}}/>
        </div>
    )
}

export default Layout;