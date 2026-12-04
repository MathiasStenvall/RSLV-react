import { Link } from "react-router";
import ThemeToggle from "../ThemeToggle";
import styles from './Menu.module.css'

function Menu({setSelectedExercise}) {
  
    return (
        <div className={styles.menuContainer}>
            <Link className={`${styles.rslv} gold`} to={"/"}>RSLV</Link>
            <div className={styles.menuRight}>
                <Link to={"/"}>Home</Link>
                <Link to={"/exercises"} onClick={() => setSelectedExercise(null)}>Exercises</Link>
                <Link to={"/stats"}>Stats</Link>
                <ThemeToggle></ThemeToggle>
                <button>Login</button>
                <button>Register</button>
            </div>
        </div>
    )
}

export default Menu;