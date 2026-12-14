import { useState } from "react";
import { Link } from "react-router";
import styles from "./BurgerMenu.module.css"
import ThemeToggle from "../ThemeToggle/ThemeToggle";

function BurgerMenu({links}){

    const [isOpen, setIsOpen] = useState(false)

    return (
        <div className={styles.burgerMenu}>
            <button className={styles.burgerButton} type="button" onClick={() => setIsOpen(!isOpen)}>
                {isOpen ? "X" : "☰"}
            </button>
            {isOpen ? (
                <div className={styles.burgerLinks}>
                    <ThemeToggle />
                    {links.map((link) => (
                        <Link
                        key={link.name}
                        to={link.href}
                        onClick={() => {
                            if(link.onClick){
                            link.onClick()
                            }
                            setIsOpen(false);
                        }}>{link.name}</Link>
                    ))}
                </div>
            ) : null }
        </div>
    )

}

export default BurgerMenu;