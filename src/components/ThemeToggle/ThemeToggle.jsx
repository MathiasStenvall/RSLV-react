import { useTheme } from "../../ThemeContext";
import { Sun, Moon } from "lucide-react"
import styles from "./ThemeToggle.module.css"

function ThemeToggle() {
    const { theme, toggleTheme } = useTheme();
    return (
        <button className={styles.themeButton} onClick={toggleTheme}>
            {theme === "light" ? <Moon /> : <Sun />}
        </button>
    )
}

export default ThemeToggle;