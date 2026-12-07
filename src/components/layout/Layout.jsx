import { Outlet } from "react-router";
import { useState } from "react";
import Menu from "../menu/Menu";
import styles from './Layout.module.css'

function Layout () {
  const [selectedExercise, setSelectedExercise] = useState(null)

    return (
        <div className={styles.layoutContainer}>
            <Menu setSelectedExercise={setSelectedExercise}/>
            <Outlet context={{selectedExercise, setSelectedExercise}}/>
        </div>
    )
}

export default Layout;