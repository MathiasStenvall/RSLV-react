import { Link } from "react-router";
import ThemeToggle from "../ThemeToggle/ThemeToggle";
import styles from './Menu.module.css'
import BurgerMenu from "../burgerMenu/BurgerMenu";

function Menu({setSelectedExercise, isLoggedIn, submitLogout, role}) {

    const navLinks = [
        {name: "Home", href:"/"},
        {name: "Exercises", href:"/exercises", onClick: () => setSelectedExercise(null)},
        {name: "Stats", href:"/stats"},
    ];

    if(isLoggedIn){
            if (role === "ADMIN"){
                navLinks.push({
                    name: "Admin",
                    href: "/admin"
                })
            }

            navLinks.push({
                name: "Logout",
                href: "/",
                onClick: submitLogout
            })
    } else {
        navLinks.push(
            {name: "Login", href:"/login"},
            {name: "Register", href:"/register"}
        );
    }
  
    return (
        <div className={styles.menuContainer}>
            <Link className={`${styles.rslv} gold`} to={"/"}>RSLV</Link>
            <div className={styles.menuRight}>
                <ThemeToggle></ThemeToggle>
                {navLinks.map((link) => (
                    <Link key={link.name} to={link.href} onClick={link.onClick}>{link.name}</Link>
                ))}
            </div>
            <BurgerMenu links={navLinks} />
        </div>
    )
}

export default Menu;