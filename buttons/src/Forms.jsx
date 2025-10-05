import React, { useState } from "react";

function SimpleForm() {
  const [inputValue, setInputValue] = useState("");   
  const [message, setMessage] = useState("");         
 
  const handleSubmission = (e) => {
    e.preventDefault(); 

    
    if (inputValue.trim() === "") {
      setMessage(" Please type something before submission.");
    } else {
      setMessage("Nice! Form submitted successfully");
    }
  };

  return (
    <div>
      <h3>Simple Form</h3>
      
      
      <form onSubmit={handleSubmission}>
        <input
          type="text"
          placeholder="Enter something..."
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)} // update state on typing
        />
        <button type="submit">Submit</button>
      </form>

      
      {message && <p>{message}</p>}
    </div>
  );
}

export default SimpleForm;
