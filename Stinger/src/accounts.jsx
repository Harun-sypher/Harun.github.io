import React, {useState} from 'react';

function Accounts(props){

    const [locations, setLocations] = useState(["Mecca", "Medinna", "Dubai", "UAE"]);
    const addLocation = () => {
        const newLocation = prompt("Enter location: ");
        if(newLocation) {
            setLocations([...locations, newLocation])//adds user input to the list using spread operator
        }
    };

    const removeLocation = () => {
        if(locations.length > 0) {
            setLocations(locations.slice(0, -1));//removes the last item on the list
        }
    };

    return(
        <>
            <h2>Using Props</h2>
            <p><i>This is a sample of what your account details</i></p>
            <p>Username: {props.name}</p>
            <p>Age: {props.age}</p>
            <p>Position: {props.position ? "Khalif" : "Citizen"}</p>

            <h2>Using Lists and .map()</h2>
            <p><i>Places to visit</i></p>
            <ul>
                {locations.map( (locations, index) => <li key={index}>{locations}</li>)}
                
            </ul>
            <button onClick={addLocation}>Add</button>
            <button onClick={removeLocation}>Remove</button>
        </>
    );
}
export default Accounts;