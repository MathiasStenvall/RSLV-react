import { useNavigate, useOutletContext } from "react-router";
import styles from "./Register.module.css"
import { useState } from "react";
import Error from "../../components/error/Error"

function Register(){
    const navigate = useNavigate();

    const [name, setName] =useState("");
    const [age, setAge] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [phoneNumber, setPhoneNumber] = useState("");
    const [sex, setSex] = useState("");
    const [height, setHeight] = useState("");
    const [currentWeight, setCurrentWeight] = useState("");

    const [error, setError] = useState(null);
    const { setIsLoggedIn, setRole } = useOutletContext();

    async function submitRegistration(e){
        e.preventDefault();
        setError(null);

        try {
            const response = await fetch("https://rslv.mstenvall.dk/api/v1/register",
                {
                    method: "POST",
                    headers: {"Content-Type": "application/json"},
                    body: JSON.stringify({
                        name,
                        age: Number(age),
                        email,
                        password,
                        phoneNumber,
                        sex,
                        height: Number(height),
                        currentWeight: Number(currentWeight)
                    })
                }
            );

            const data = await response.json();

            if (!response.ok){
                setError({
                    code: data.status,
                    message: data.message
                });
                return;
            }
    
        try {
            const loginResponse = await fetch("https://rslv.mstenvall.dk/api/v1/login",
                                            {
                                                method: "POST",
                                                headers: {"Content-Type": "application/json"},
                                            body: JSON.stringify({
                                                email: email,
                                                password: password
                                            })
                                            }
                                        );
            const loginData = await loginResponse.json();

            if (!loginResponse.ok){
                setError({
                    code: loginData.status,
                    message: "Account created, but login failed, please login manually."
                });
                return;
            }

            localStorage.setItem("token", loginData.token);

            const payload = JSON.parse(atob(loginData.token.split(".")[1]))
            setIsLoggedIn(true);
            setRole(payload.role)

            navigate(payload.role === "ADMIN" ? "/admin" : "/");
        } catch (loginErr){
            console.error(loginErr);
            setError({
                code: "Network error",
                message: "Account created, but login failed, please login manually."
            })
        }
    } catch (err){
            console.error(err);
            setError({
                code: "Network error.",
                message: "Unable to reach the server."
            })
        }
    }


    return (
        <div className={styles.registerContainer}>
            <h1 className="gold">Registration</h1>
            {error ? (<Error code={error.code} title="Registration/login failed." message={error.message} />) : null}
            <form onSubmit={submitRegistration}>
                <label htmlFor="name" className="white">Name</label>
                <input id="name" type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Name" required />

                <label htmlFor="age" className="white">Age</label>
                <input id="age" type="number" value={age} onChange={(e) => setAge(e.target.value)} placeholder="Age" required />

                <label htmlFor="email" className="white">Email</label>
                <input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" required />

                <label htmlFor="password" className="white">Password</label>
                <input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" required />

                <label htmlFor="phoneNumber" className="white">Phone number</label>
                <input id="phoneNumber" type="tel" value={phoneNumber} onChange={(e) => setPhoneNumber(e.target.value)} placeholder="Phone number" required />

                <label htmlFor="sex" className="white">Gender</label>
                <select id="sex" value={sex} onChange={(e) => setSex(e.target.value)} required>
                    <option value="" disabled className={styles.placeholderOption}>Select</option>
                    <option value="MALE">Male</option>
                    <option value="FEMALE">Female</option>
                </select>

                <label htmlFor="height" className="white">Height</label>
                <input id="height" type="number" value={height} onChange={(e) => setHeight(e.target.value)} placeholder="Height (cm)" required />

                <label htmlFor="currentWeight" className="white">Current weight</label>
                <input id="currentWeight" type="number" step="0.1" value={currentWeight} onChange={(e) => setCurrentWeight(e.target.value)} placeholder="Current weight (kg)" required />

                <button type="submit">Register</button>
            </form>
        </div>
    )
}

export default Register;