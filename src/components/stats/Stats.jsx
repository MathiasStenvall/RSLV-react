import { useEffect, useState } from "react";
import Counter from "../counter/Counter";


function Stats(){
    const [stats, setStats] = useState();

    useEffect (() => {
        fetch("/api/v1/stats")
        .then(result => result.json())
        .then(data => setStats(data))
    }, []);

    if (!stats){
        return (
            <div className="home-container">
                <p>Loading...</p>
            </div>
        )
    }

    return (
        <div className="stats-container">
            <h1 className="white">STATS</h1>
            <p>These are the stats for the RSLV API, which include the amount of exercises we offer,
                different equipments used, body parts we focus on, as well as
                the specific muscles being targeted.
            </p>
            <br></br>
            <div class="stats-table-container">
                <table class="stats-table">
                    <thead>
                        <tr>
                            <th>Exercises</th>
                            <th>Equipment</th>
                            <th>Body parts</th>
                            <th>Target muscles</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>{stats.exercises}</td>
                            <td>{stats.equipment}</td>
                            <td>{stats.bodyParts}</td>
                            <td>{stats.targetMuscles}</td>
                        </tr>
                    </tbody>
                </table>
            </div>
            <br />  
            <Counter />
        </div>
    )
}

export default Stats;