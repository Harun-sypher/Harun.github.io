import React, {useState} from 'react';

function Toggler(){

    const[visible, setVisible] = useState(true);


    return(

        <div>
            <div className="Qn1">
                <h3>Toggler</h3>
                <button className = {visible ? "Hide" : "Show"} onClick={() => setVisible(!visible)}>Show/Hide  
                </button>

                {visible && (
                        <p>This is a simple paragraph that will make a visual presentation of the toggle button</p> 
                )}
                
            </div>

        </div>
    );
}
export default Toggler;