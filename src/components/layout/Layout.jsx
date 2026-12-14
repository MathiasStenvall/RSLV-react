import { Outlet } from "react-router";
import { useState } from "react";
import Menu from "../menu/Menu";
import styles from './Layout.module.css'

function Layout () {
  const [selectedExercise, setSelectedExercise] = useState(null)
  const [isLoggedIn, setIsLoggedIn] = useState(() => Boolean(localStorage.getItem("token")));

  function submitLogout(){
    localStorage.removeItem("token");
    setIsLoggedIn(false);
  }

    return (
        <div className={styles.layoutContainer}>
            <Menu setSelectedExercise={setSelectedExercise} isLoggedIn={isLoggedIn} submitLogout={submitLogout}/>
            <Outlet context={{selectedExercise, setSelectedExercise, setIsLoggedIn}}/>
        </div>
    )
}

export default Layout;