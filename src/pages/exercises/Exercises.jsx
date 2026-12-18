import { useEffect, useState } from "react";
import { useOutletContext } from "react-router";
import styles from './Exercises.module.css'

function Exercises() {
    const BASE_URL = import.meta.env.VITE_API_URL;

    const {selectedExercise, setSelectedExercise} = useOutletContext()
    const [exercises, setExercises] = useState([])
    const [page, setPage] = useState(1)
    const [pageInput, setPageInput] = useState("")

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

    function findExercise(i){
        i.preventDefault()
        const number = Number(pageInput)
        if (number >= 1){
            setPage(number)
        }
        setPageInput("")
    }

        if (selectedExercise) {
            return (
                    <div className={styles.selectedExercise}>
                        <h2 className="gold">{selectedExercise.name.toUpperCase()}</h2>
                        <p>Id: {selectedExercise.id}</p>
                        <p>Body part: {selectedExercise.bodyParts[0].bodyPart}</p>
                        <p>Target muscle: {selectedExercise.targetMuscles[0].targetMuscle}</p>
                        <img src={selectedExercise.gifUrl} alt={selectedExercise.name} />
                        <div className={styles.instructions}> 
                            <p>Instructions:</p>
                            <p>{selectedExercise.instructions}</p>                            
                        </div>
                        <br />
                        <button onClick={() => setSelectedExercise(null)}>Back</button>
                    </div>
                    )
        } else {
            return (
                <div>
                    <h1 className="white">Exercises</h1>
                    <form className={styles.form} onSubmit={findExercise}>
                        <button type="button" onClick={() => {setPage(page - 1); setPageInput("")}} disabled={page === 1}>&lt; Previous</button>
                        <button type="button" onClick={() => {
                            setPage(1)
                            setPageInput("")}}>Reset</button>
                        <input className={styles.pagination} type="number" min={1} placeholder={page} value={pageInput}
                            onChange={i => setPageInput(i.target.value)} autoFocus/>
                        <button type="submit">Find</button>
                        <button type="button" onClick={() => {setPage(page + 1); setPageInput("")}}>Next &gt;</button>
                    </form>
                    <br />
                    <hr />
                    {exercises.length === 0 ? (
                        <div>
                            <br />
                            <p>No exercises were found with page: {page}</p>
                        </div>
                        ) : (
                        <div className={styles.exercisesContainer}>
                        {exercises.map(e => (
                            <div className={styles.exerciseCard} key={e.id} onClick={() => setSelectedExercise(e)}>
                                <h3>{e.name.toUpperCase()}</h3>
                                <p>Body part: {e.bodyParts[0].bodyPart}</p>
                            </div>
                        ))}
                    </div>
                        )}
                    
                </div>
        )}
}

export default Exercises;