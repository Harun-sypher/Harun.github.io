
function RoleModels (){
    const model = ["Muhammad(SAW)","Ibrahim(AS)","Musa(AS)"];

    return(
        <div>
            <h1>Dealing with Lists📃</h1>
            <h3>My Role Models</h3>
            <ul>
                {model.map((model) => <li>{model}</li>)}
            </ul>
        </div>
    );
}   
export default RoleModels;