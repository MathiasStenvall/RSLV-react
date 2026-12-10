import { useTheme } from "../../ThemeContext";
import Muscular from '../../assets/Muscular.png'
import Muscular2 from '../../assets/Muscular2.png'
import TrailerCards from "../../components/trailerCards/TrailerCards";
import styles from './Home.module.css'

function Welcome(){
    const { theme } = useTheme();

    return (
        <div className={styles.heroSection}>
            <div className={styles.homeContainer}>
                <h1 className="white">TRAIN SMARTER</h1>
                <h1 className="gold">BE STRONGER</h1>
                <p>Welcome to RSLV, an API to find your next training exercises.
                    <br /><br />
                    Wether you are an experienced trainer or a complete begginner, RSLV 
                    will give you inspiration for your next workout. <br />
                    We offer an extended
                    database with exercises, each containing information on what is being trained,
                    how it shall be performed, and a short gif displaying the proper technique.
                </p>
            </div>
            <TrailerCards/>
            <img src={theme=== "dark" ? Muscular : Muscular2} className={styles.heroImage} alt="Muscular back"></img>
        </div>
    )
}

export default Welcome;