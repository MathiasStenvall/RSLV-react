import { useState } from "react";
import styles from "./CreateExercise.module.css"

const bodyPartsOptions = [
        "shoulders",
        "upper arms",
        "lower arms",
        "chest",
        "back",
        "waist",
        "upper legs",
        "lower legs",
        "cardio",
        "neck"
    ];

    const equipmentOptions = [
        "stepmill machine",
        "elliptical machine",
        "trap bar",
        "stationary bike",
        "smith machine",
        "EZ bar",
        "dumbbell",
        "rope",
        "barbell",
        "leverage machine",
        "cable",
        "bodyweight",
        "assisted",
        "resistance band",
        "roller",
        "weighted",
        "sled machine",
        "stability ball",
        "bosu ball",
        "kettlebell",
        "suspension trainer",
        "medicine ball",
        "ab wheel",
        "olympic barbell",
        "tire",
        "upper body ergometer",
        "hammer",
        "ski ergometer",
        "towel",
        "tennis ball"
    ]

    const targetMuscleOptions = [
    "erector spinae",
    "abdominals",
    "triceps",
    "glutes",
    "pectorals",
    "deltoids",
    "latissimus dorsi",
    "biceps",
    "calves",
    "cardiovascular system",
    "quadriceps",
    "hamstrings",
    "abductors",
    "upper back",
    "forearms",
    "serratus anterior",
    "trapezius",
    "adductors",
    "levator scapulae"
    ];

const secondaryMuscleOptions = [
    "pectorals",
    "deltoids",
    "hip flexors",
    "core",
    "quadriceps",
    "hamstrings",
    "calves",
    "triceps",
    "upper back",
    "forearms",
    "biceps",
    "feet",
    "ankles",
    "glutes",
    "erector spinae",
    "trapezius",
    "obliques",
    "hands",
    "wrists",
    "back",
    "brachialis",
    "rhomboids",
    "rear deltoids",
    "latissimus dorsi",
    "rotator cuff",
    "wrist flexors",
    "grip muscles",
    "ankle stabilizers",
    "soleus",
    "adductors",
    "wrist extensors",
    "abdominals",
    "sternocleidomastoid",
    "tibialis anterior"
    ];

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
                        <input id="name" type="text" value={name} onChange={(e) => setName(e.target.value)} required/>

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
                        {errorMessage && <p className={styles.errorMessage}>{errorMessage}</p>}
                    </form>
                </div>
            )
        }   

    export default CreateExercise;