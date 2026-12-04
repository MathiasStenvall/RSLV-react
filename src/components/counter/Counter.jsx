import {useState, useEffect} from "react"

function Counter(){
    const [counter, setCounter] = useState();

    useEffect(() => {
        fetch("/api/v1/counter")
        .then(result => result.text())
        .then(data => setCounter(data))
    }, [])

    if (!counter){
        return <p>Loading...</p>
    }

    return (
        <div>
            <h1 className="white">COUNTER</h1>
            <p>{counter}</p>
        </div>
    )
}

export default Counter;