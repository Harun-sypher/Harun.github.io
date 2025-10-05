import React, {useState} from 'react';

function EventHandler(){
    const [name, setName] = useState();
    const nameChanger = ()=>{
            
        setName("Muhammad(ﷺ)");
    }
    const reset = ()=>{

        setName("");
    }
    
    return(

        <div>
            <h2>Simple name changer</h2>
            <p>Name: {name}</p>
            <button onClick={nameChanger}>Reveal name</button>
            <button onClick={reset}>Reset</button>
        </div>
     );
export default EventHandler;