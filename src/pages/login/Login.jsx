import { useState } from "react";
import styles from "./Login.module.css"
import { useNavigate, useOutletContext } from "react-router";
import Error from "../../components/error/Error"

function Login(){
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [error, setError] = useState(null)
   
    const navigate = useNavigate();
    const { setIsLoggedIn, setRole } = useOutletContext()

    async function handleLogin(e){
        e.preventDefault();
        setError(null);

        try {
            const response = await fetch("https://rslv.mstenvall.dk/api/v1/login",
                                            {
                                                method: "POST",
                                                headers: {"Content-Type": "application/json"},
                                            body: JSON.stringify({
                                                email: email,
                                                password: password
                                            })
                                            }
            )
            const data = await response.json();

            if (!response.ok){
                setError({
                    code: data.status,
                    message: data.message
                });
                return;
            }

            localStorage.setItem("token", data.token)

            const payload = JSON.parse(atob(data.token.split(".")[1]))
            setIsLoggedIn(true)
            setRole(payload.role)

            navigate(payload.role === "ADMIN" ? "/admin" : "/")
            
        } catch (err){
            console.error(err);
            setError({
                code: "Network error",
                message: "Unable to reach the server."
            })
        }
    }

    return (
        <div className={styles.loginContainer}>
             {error ? (
                <Error code={error.code} title="Login failed" message={error.message} />
            ) : null }
            <h1 className="gold">Login</h1>
            <form onSubmit={handleLogin}>
                <label htmlFor="email" className="white">Email</label>
                <input 
                id="email"
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required/>
                <label htmlFor="password" className="white">Password</label>
                <input 
                id="password"
                type="password" 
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