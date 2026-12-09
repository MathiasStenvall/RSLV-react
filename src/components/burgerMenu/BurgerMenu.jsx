import { useState } from "react";
import styles from "./BurgerMenu.module.css"
import ThemeToggle from "../ThemeToggle/ThemeToggle";

function BurgerMenu({links}){

    const [isOpen, setIsOpen] = useState(false)

    return (
        <div className={styles.burgerMenu}>
            <button className={styles.burgerButton} onClick={() => setIsOpen(!isOpen)}>
                {isOpen ? "X" : "☰"}
            </button>
            {isOpen ? (
                <div className={styles.burgerLinks}>
                    <ThemeToggle />
                    {links.map((link) => (
                        <a key={link.name} href={link.href}>{link.name}</a>
                    ))}
                </div>
            ) : null }
        </div>
    )

}

export default BurgerMenu;