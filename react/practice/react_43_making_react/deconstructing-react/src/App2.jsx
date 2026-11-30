import React, { useState } from './React'
import { render } from './React-DOM-Render'
import './App2.css'

function App2() {
    const [count, setCount] = useState(0)
    const [count2, setCount2] = useState(10)
    const [name, setName] = useState('Ksd')

    return (
        <div className='App2'>
            <h1 style={{ textAlign: 'center', color: 'blue', userSelect: 'none', cursor: 'pointer' }}
                onClick={() => {
                    setCount(count + 1)
                }}
            >
                Hello, Welcome to App2 {count} times

            </h1>

            <h1 style={{ textAlign: 'center', color: 'blue', userSelect: 'none', cursor: 'pointer' }}
                onClick={() => {
                    setCount2(count2 + 1)
                }}
            >
                Hello, Welcome to App2 Again {count2} times
            </h1>
            <h1 style={{ textAlign: 'center', color: 'orange' }}>{name}</h1>
            <div style={{ textAlign: 'center' }}>
                <input
                    type="text"
                    onChange={(e) => setName(e.target.value)}
                    value={name}
                />
            </div>
        </div>
    )
}

console.log(<App2 />)

render(<App2 />, document.getElementById('root'))

export default App2
