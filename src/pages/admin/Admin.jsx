import { useState } from "react";
import styles from "./Admin.module.css"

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

function Admin(){
    const [showCreateForm, setShowCreateForm] = useState(false);
    const [name, setName] = useState("")
    const [gifUrl, setGifUrl] = useState("")
    const [instructions, setInstructions] = useState("")
    const [bodyPart, setBodyPart] = useState("")
    const [targetMuscle, setTargetMuscle] = useState("")
    const [equipment, setEquipment] = useState("")    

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
                    <button type="button" onClick={() => setShowCreateForm(!showCreateForm)}>Create</button>
                </div>

                <div className={styles.cardContainer}>
                    <h2 className="gold">Modify exercise</h2>
                    <p>If you wish the modify an existing exercise, fill out our form to update it.</p>
                    <br />
                    <button type="button">Modify</button>
                </div>

                <div className={styles.cardContainer}>
                    <h2 className="gold">Delete exercise</h2>
                    <p>Choose this option if you wish to permanently delete an exercise from our database.
                        Once confirmed, this action cannot be reverted.
                    </p>
                    <br />
                    <button type="button">Delete</button>
                </div>
            </div>

            {showCreateForm && (
                <div className={styles.formContainer}>
                    <h2 className="gold">Create new exercise</h2>
                    <form onSubmit={(e)=> e.preventDefault()}>
                        <label htmlFor="name" className="white">Exercise name:</label>
                        <input id="name" type="text" value={name} onChange={(e) => setName(e.target.value)} required/>

                        <label htmlFor="gif" className="white">Gif url:</label>
                        <input id="gif" type="url" value={gifUrl} onChange={(e) => setGifUrl(e.target.value)} />

                        <label htmlFor="bodyPart" className="white">Body part:</label>
                        <select id="bodyPart"
                                value={bodyPart}
                                onChange={(e) => setBodyPart(e.target.value)}
                                required >
                                <option value="" disabled>Select body part:</option>
                                {bodyPartsOptions.map((bp) => (
                                    <option key={bp} value={bp}>{bp}</option>
                                ))}
                        </select>

                        <label htmlFor="targetMuscle" className="white">Target muscle:</label>
                        <select id="targetMuscle"
                                value={targetMuscle}
                                onChange={(e) => setTargetMuscle(e.target.value)}
                                required >
                                <option value="" disabled>Select muscle:</option>
                                {targetMuscleOptions.map((tm) => (
                                    <option key={tm} value={tm}>{tm}</option>
                                ))}
                        </select>

                        <label htmlFor="equipment" className="white">Equipment:</label>
                        <select id="equipment"
                                value={equipment}
                                onChange={(e) => setEquipment(e.target.value)}
                                required >
                                <option value="" disabled>Select equipment:</option>
                                {equipmentOptions.map((eq) => (
                                    <option key={eq} value={eq}>{eq}</option>
                                ))}
                        </select>

                        <label htmlFor="instructions" className="white">Instructions:</label>
                        <textarea id="instructions" value={instructions} onChange={(e)=>setInstructions(e.target.value)} required />
                        <br />
                        <button type="submit">Create</button>
                    </form>
                </div>
            )}
        </div>
    )
}

export default Admin;