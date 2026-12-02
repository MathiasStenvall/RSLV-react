import { Outlet } from "react-router";
import { useState } from "react";
import Menu from "./Menu";

function Layout () {
  const [selectedExercise, setSelectedExercise] = useState(null)

    return (
        <div className="layout-container">
            <Menu setSelectedExercise={setSelectedExercise}/>
            <Outlet context={{selectedExercise, setSelectedExercise}}/>
        </div>
    )
}

export default Layout;