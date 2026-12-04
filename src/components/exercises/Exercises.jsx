import { useEffect, useState } from "react";
import { useOutletContext } from "react-router";

function Exercises() {
    const BASE_URL = import.meta.env.VITE_API_URL;

    const {selectedExercise, setSelectedExercise} = useOutletContext()
    const [exercises, setExercises] = useState([])
    const [page, setPage] = useState(1)

    useEffect(() => {
        fetch(BASE_URL+`/exercise?page=${page}`)
        .then(response => {
            if (!response.ok) {
                throw new Error("Failed to fetch exercises from API")
            }
        return response.json()
        })
        .then(data => setExercises(data))
        .catch(error => console.log(error))
    }, [page]);

        if (selectedExercise) {
            return (
                    <div className="selected-exercise">
                        <h2 className="gold">{selectedExercise.name.toUpperCase()   }</h2>
                        <p>Body part: {selectedExercise.bodyParts[0].bodyPart}</p>
                        <p>Target muscle: {selectedExercise.targetMuscles[0].targetMuscle}</p>
                        <img src={selectedExercise.gifUrl} alt={selectedExercise.name} />
                        <div className="instructions"> 
                            <p>Instructions:</p>
                            <p>{selectedExercise.instructions}</p>                            
                        </div>
                        <button onClick={() => setSelectedExercise(null)}>Back</button>
                    </div>
                    )
        } else {
            return (
                <div className="exercises-container">
                    {exercises.map(e => (
                        <div className="exercise-card" key={e.id} onClick={() => setSelectedExercise(e)}>
                            <h3>{e.name.toUpperCase()}</h3>
                            <p>Body part: {e.bodyParts[0].bodyPart}</p>
                        </div>
                    ))}
                </div>
        )}
}

export default Exercises;