import React, {useState} from 'react';


function Coolfts(){

    const [nums, setNums] = useState(0);
    const increase = () => {
        setNums(nums + 1)//increases value by 1
    }
    const decrease = () => {
        setNums(nums - 1);//reduces value by 1
    }
    const reset = () => {
        setNums(0)//sets the value to 0
    }


    return(
        <>
        <div>
            <h3>Counter</h3>
            <p>Value = {nums}</p>
            <button onClick={increase}>Increase⬆️</button>
            <button onClick={decrease}>Decrease⬆⬇️</button>
            <button onClick={reset}>Reset♻️</button>
        </div>
        <div>

        </div>
        </>
    );
}
export default Coolfts;