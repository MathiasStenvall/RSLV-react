import { useState } from "react";
import styles from "./CreateExercise.module.css"
import {bodyPartsOptions, equipmentOptions, targetMuscleOptions} from "../../files/ExerciseOptions.js"
import Error from "../error/Error.jsx";

function CreateExercise({ onSuccess }){

    const [name, setName] = useState("")
    const [gifUrl, setGifUrl] = useState("")
    const [instructions, setInstructions] = useState("")
    const [bodyPart, setBodyPart] = useState("")
    const [targetMuscle, setTargetMuscle] = useState("")
    const [equipment, setEquipment] = useState("")   

    const [errorMessage, setErrorMessage] = useState("")

     async function createExercise(e){
            e.preventDefault()
    
            setErrorMessage("")
    
            const token = localStorage.getItem("token")
    
            try {
                const response = await fetch("https://rslv.mstenvall.dk/api/v1/exercise",
                                        {
                                            method: "POST",
                                            headers: {
                                                "Content-Type": "application/json",
                                                "Authorization": `Bearer ${token}`
                                            },
                                            body: JSON.stringify({
                                                name,
                                                gifUrl,
                                                bodyParts: [
                                                    {bodyPart: bodyPart}
                                                ],
                                                targetMuscles: [
                                                    {targetMuscle: targetMuscle}
                                                ],
                                                equipments: [
                                                    {equipment: equipment}
                                                ],
                                                instructions
                                            })
                                        }
                )
                if (!response.ok){
                    setErrorMessage(`Failed to create exercise. Error: ${response.status}`)
                    return
                }
    
                const data = await response.json()
    
                onSuccess(`${data.name} was successfully created.`)
    
                setName("")
                setGifUrl("")
                setBodyPart("")
                setTargetMuscle("")
                setEquipment("")
                setInstructions("")
            } catch (error) {
                setErrorMessage("Couldn't connect to the server.")
                console.log(error)
            }
        }

        return (
                <div className={styles.formContainer}>
                    <h2 className="gold">Create new exercise</h2>
                    <form onSubmit={createExercise}>
                        <label htmlFor="name" className="white">*Exercise name:</label>
                        <input id="name" type="text" value={name} onChange={(e) => setName(e.target.value)} required autoFocus/>

                        <label htmlFor="gif" className="white">Gif url:</label>
                        <input id="gif" type="url" value={gifUrl} onChange={(e) => setGifUrl(e.target.value)} />

                        <label htmlFor="bodyPart" className="white">*Body part:</label>
                        <select id="bodyPart"
                                value={bodyPart}
                                onChange={(e) => setBodyPart(e.target.value)}
                                required >
                                <option value="" disabled>Select body part:</option>
                                {bodyPartsOptions.map((bp) => (
                                    <option key={bp} value={bp}>{bp}</option>
                                ))}
                        </select>

                        <label htmlFor="targetMuscle" className="white">*Target muscle:</label>
                        <select id="targetMuscle"
                                value={targetMuscle}
                                onChange={(e) => setTargetMuscle(e.target.value)}
                                required >
                                <option value="" disabled>Select muscle:</option>
                                {targetMuscleOptions.map((tm) => (
                                    <option key={tm} value={tm}>{tm}</option>
                                ))}
                        </select>

                        <label htmlFor="equipment" className="white">*Equipment:</label>
                        <select id="equipment"
                                value={equipment}
                                onChange={(e) => setEquipment(e.target.value)}
                                required >
                                <option value="" disabled>Select equipment:</option>
                                {equipmentOptions.map((eq) => (
                                    <option key={eq} value={eq}>{eq}</option>
                                ))}
                        </select>

                        <label htmlFor="instructions" className="white">*Instructions:</label>
                        <textarea id="instructions" value={instructions} onChange={(e)=>setInstructions(e.target.value)} required />
                        <br />
                        <button type="submit">Create</button>
                        {errorMessage && <Error code="Error" title="Something went wrong" message={errorMessage}/>}
                    </form>
                </div>
            )
        }   

    export default CreateExercise;