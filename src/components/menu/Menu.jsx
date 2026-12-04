import { Link } from "react-router";
import ThemeToggle from "../ThemeToggle";

function Menu({setSelectedExercise}) {
  
    return (
        <div className="menu-container">
            <Link className="rslv gold" to={"/"}>RSLV</Link>
            <div className="menu-right">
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