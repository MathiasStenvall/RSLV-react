import { useNavigate } from "react-router";
import styles from "./Error.module.css"

function Error({ code, title, message, fullPage=false }){
const navigate = useNavigate();

    if (fullPage){
        return (
            <div className={styles.errorPage}>
                <h1 className="gold">{code}</h1>
                <h2 className="white">{title}</h2>
                <p>{message}</p>
                <button onClick={() => navigate("/")}>Return home</button>
            </div>
        )
    }

    return (
        <div className={styles.errorMessage}>
            <strong>{code} - {title}</strong>
            <p>{message}</p>
        </div>
    )
}

export default Error;