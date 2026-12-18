import { useState } from "react";
import styles from "./Admin.module.css"
import CreateExercise from "../../components/createExercise/CreateExercise";
import DeleteExercise from "../../components/deleteExercise/DeleteExercise";
import ModifyExercise from "../../components/modifyExercise/ModifyExercise";

function Admin(){
    const [successMessage, setSuccessMessage] = useState("")
    const [activeForm, setActiveForm] = useState(null)

    return (
        <div>
            <h1 className="white">Admin dashboard</h1>
            <div className={styles.adminContainer}>
                <div className={styles.cardContainer}>
                    <h2 className="gold">Add exercise</h2>
                    <p>After filling in our form, a new exercise will be created and added to our database,
                                and displayed at the end of our "exercises" page.
                    </p>
                    <br />
                    <button type="button" onClick={() => {
                                setActiveForm(activeForm === "create" ? null : "create")
                                setSuccessMessage("")}}>Create</button>
                </div>
        
                <div className={styles.cardContainer}>
                    <h2 className="gold">Modify exercise</h2>
                    <p>If you wish the modify an existing exercise, fill out our form to update it.</p>
                    <br />
                    <button type="button" onClick={() => {
                        setActiveForm(activeForm === "modify" ? null : "modify")
                        setSuccessMessage("")
                    }}>Modify</button>
                </div>
        
                <div className={styles.cardContainer}>
                    <h2 className="gold">Delete exercise</h2>
                    <p>Choose this option if you wish to permanently delete an exercise from our database.
                                Once confirmed, this action cannot be reverted.
                    </p>
                    <br />
                    <button type="button" onClick={() => {
                        setActiveForm(activeForm === "delete" ? null : "delete")
                        setSuccessMessage("")
                    }}>Delete</button>
                </div>
            </div>
            {activeForm === "create" && (
                <CreateExercise onSuccess={(message) => {
                    setActiveForm(null)
                    setSuccessMessage(message)
                }}/>
            )}

            {activeForm === "delete" && (
                <DeleteExercise onSuccess={(message) => {
                    setActiveForm(null)
                    setSuccessMessage(message)
                }}/>
            )}

            {activeForm === "modify" && (
                <ModifyExercise onSuccess={(message) => {
                    setActiveForm(null)
                    setSuccessMessage(message)
                }}/>
            )}

            {successMessage && <p className={styles.successMessage}>{successMessage}</p>}
            
        </div>
    )
}

export default Admin;