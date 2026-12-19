import { useState } from "react"
import styles from "./ModifyExercise.module.css"
import {bodyPartsOptions, equipmentOptions, targetMuscleOptions} from "../../files/ExerciseOptions.js"
import Error from "../error/Error.jsx"

function ModifyExercise({ onSuccess }){
    const [id, setId] = useState("")
    const [exercise, setExercise] = useState(null)
    const [errorMessage, setErrorMessage] = useState("")

    const [name, setName] = useState("")
    const [gifUrl, setGifUrl] = useState("")
    const [instructions, setInstructions] = useState("")
    const [bodyPart, setBodyPart] = useState("")
    const [targetMuscle, setTargetMuscle] = useState("")
    const [equipment, setEquipment] = useState("")   

    async function findExercise(e){
        e.preventDefault()
        setExercise(null)
        setErrorMessage("")

        const token = localStorage.getItem("token")

        try {
            const response = await fetch(`https://rslv.mstenvall.dk/api/v1/exercise/${id}`,
                {
                    method: "GET",
                    headers: {"Authorization": `Bearer ${token}`}
                }
            )

            if (!response.ok){  
                setErrorMessage(`Couldn't find the exercise. Error: ${response.status}`)
                return
            }

            const data = await response.json()
            setExercise(data)
            setName(data.name)
            setGifUrl(data.gifUrl || "")
            setInstructions(data.instructions)
            setBodyPart(data.bodyParts[0]?.bodyPart || "")
            setTargetMuscle(data.targetMuscles[0]?.targetMuscle || "")
            setEquipment(data.equipments[0]?.equipment || "")
        } catch (error){
            setErrorMessage(`Couldn't reach the server`)
            console.log(error)
        }
    }

    async function updateExercise(e){
        e.preventDefault()
        setErrorMessage("")

        const token = localStorage.getItem("token")

        try {
            const response = await fetch(`https://rslv.mstenvall.dk/api/v1/exercise/${id}`,
                {
                    method: "PUT",
                    headers: {
                        "Content-Type": "application/json",
                        "Authorization": `Bearer ${token}`
                    },
                    body: JSON.stringify({
                                    ...exercise,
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
                setErrorMessage(`Failed to update the exercise. Error: ${response.status}`)
                return
            }

            const data = await response.json()

            onSuccess(`${data.name} was successfully updated.`)
        } catch (error) {
            setErrorMessage("Couldn't reach the server.")
            console.log(error)
        }
    }

    return (
        <div className={styles.formContainer}>
            <h2 className="gold">Modify exercise</h2>
            <form onSubmit={findExercise}>
                <label htmlFor="exerciseId" className="white">Exercise Id:</label>
                <input id="exerciseId" type="number" min={1} value={id} onChange={(e)=> {
                    setId(e.target.value)
                    setExercise(null)
                    setErrorMessage("")
                    }} required autoFocus/>
                <br />
                <button type="submit">Find</button>
                {errorMessage && <Error code="Error" title="Something went wrong" message={errorMessage}/>}
            </form>

            {exercise && (
                <div>
                    <p className="white">Found exercise:</p>
                    <form onSubmit={updateExercise}>
                        <label htmlFor="name" className="white">*Name:</label>
                        <input id="name" type="text" value={name} onChange={(e) => {
                            setName(e.target.value)
                        }} required/>

                        <label htmlFor="gif" className="white">Gif url:</label>
                        <input id="gif" type="text" value={gifUrl} onChange={(e) => {
                            setGifUrl(e.target.value)
                        }}/>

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
                        <button type="submit">Update</button>
                        {errorMessage && <Error code="Error" title="Something went wrong" message={errorMessage}/>}
                    </form>
                </div>
            )}
        </div>
    )
}

export default ModifyExercise