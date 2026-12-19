import { useState } from "react";
import styles from "./DeleteExercise.module.css"
import Error from "../error/Error.jsx"


function DeleteExercise({ onSuccess }){
    const [id, setId] = useState("")
    const [errorMessage, setErrorMessage] = useState("")

    async function deleteExercise(e){
        e.preventDefault()
        if (!window.confirm(`Are you sure you want to delete exercise with id: ${id}?`)){
            return
        }
        setErrorMessage("")

        const token = localStorage.getItem("token")

        try {
            const response = await fetch(`https://rslv.mstenvall.dk/api/v1/exercise/${id}`,
                {
                    method: "DELETE",
                    headers: {"Authorization": `Bearer ${token}`}
                }
            )

            if (!response.ok){
                setErrorMessage(`Failed to delete exercise. Error: ${response.status}`)
                return
            }

            onSuccess(`Exercise with id: ${id} was successfully deleted.`)
            setId("")
        } catch (error) {
            setErrorMessage("Couldn't reach the server.")
            console.log(error)
        }
    }

    return (
        <div className={styles.formContainer}>
            <h2 className="gold">Delete Exercise</h2>
            <form onSubmit={deleteExercise}>
                <label htmlFor="exerciseId" className="white">Exercise Id:</label>
                <input id="exerciseId" type="number" min="1" value={id} onChange={(e) => setId(e.target.value)} required autoFocus />
                <br />
                <button type="submit">Delete</button>
                {errorMessage && <Error code="Error" title="Something went wrong" message={errorMessage}/>}
            </form>
        </div>
    )
}

export default DeleteExercise;