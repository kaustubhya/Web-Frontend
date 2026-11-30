import { useState, useEffect } from "react";


const New_Counter_Functional = ({ name }) => {
    const [count, setCount] = useState(0);
    const [count2, setCount2] = useState(0);

    useEffect(() => {
        const timerId = setInterval(() => {
            console.log('hi new')
        }, 1000);
        console.log('useEffect called')
        console.log(document.querySelector('#new-counter-title'))

        return () => {
            console.log('cleanup function called')
            clearInterval(timerId);
        }
        // cleanup function is used to clear the interval when the component is unmounted, preventing memory leaks and unnecessary background processes.
    }, []);

    return (
        <>
            <h1 className="mt-4" id="new-counter-title">{name}</h1>
            <div className="flex items-center gap-4 mt-6">
                <button onClick={() => setCount(count - 1)} className="bg-blue-400 px-4 py-1">Count Decrease</button>
                <h2>{count}</h2>
                <button onClick={() => setCount(count + 1)} className="bg-blue-400 px-4 py-1">Count Increase</button>
            </div>
            <div className="flex items-center gap-4 mt-6">
                <button onClick={() => setCount2(count2 - 1)} className="bg-blue-400 px-4 py-1">Count2 Decrease</button>
                <h2>{count2}</h2>
                <button onClick={() => setCount2(count2 + 1)} className="bg-blue-400 px-4 py-1">Count2 Increase</button>
            </div>
        </>
    )
}

export default New_Counter_Functional
