import React, {useState} from 'react';

function Counter (){

    const [count, setCount] = useState(0);

    const increment = () => {
        setCount(count+1);
    }
    const decrement = () => {
        setCount(count-1);
    }


    const reset = () => {
        setCount(0)
    }

    return(
        <div className="myBox">
            <p>COUNT: {count}</p>
            <button onClick={increment}>++ Increase ++</button><br /> <br />
            <button onClick={decrement}>-- Decrease --</button><br /> <br />
            <button onClick={reset}>RESET</button>
        </div>
    );
}
export default Counter;