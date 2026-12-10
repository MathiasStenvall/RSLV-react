import { Dumbbell, BookOpen, PlayCircle } from "lucide-react";
import styles from "./TrailerCards.module.css"

function TrailerCards(){
    return (
        <div className={styles.trailerCardsContainer}>
            <div className={styles.trailerCard}>
                <Dumbbell className="gold"/>
                <h2 className="white">1500+ Exercises</h2>
            </div>
            <div className={styles.trailerCard}>
                <BookOpen className="gold"/>
                <h2 className="white">Detailed instructions</h2>
            </div>
            <div className={styles.trailerCard}>
                <PlayCircle className="gold"/>
                <h2 className="white">Visual demonstrations</h2>
            </div>
        </div>
    )
}

export default TrailerCards;