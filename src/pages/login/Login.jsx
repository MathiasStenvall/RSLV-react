import { useState } from "react";
import styles from "./Login.module.css"

function Login(){
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")

    function handleLogin(){
        
    }

    return (
        <div className={styles.loginContainer}>
            <h1 className="gold">Login</h1>
            <form onSubmit={handleLogin}>
                <input type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required/>
                <input type="password" 
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required/>
                <button type="submit">Login</button>
            </form>
        </div>
    )
}

export default Login;