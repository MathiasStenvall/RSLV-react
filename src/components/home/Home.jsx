import { useTheme } from "../../ThemeContext";
import Muscular from '../../assets/Muscular.png'
import Muscular2 from '../../assets/Muscular2.png'

function Welcome(){
    const { theme } = useTheme();

    return (
        <div className="hero-section">
            <div className="home-container">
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
            <img src={theme=== "dark" ? Muscular : Muscular2} className="hero-image" alt="Muscular back"></img>
        </div>
    )
}

export default Welcome;