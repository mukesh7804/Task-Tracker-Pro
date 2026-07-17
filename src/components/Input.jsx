import react from "react";

const Input = (props) => {
  return (
    <div>   
        <input 
          className = "input-field" 
          type = "text" 
          placeholder = "Enter Your Task" 
          value={props.value}
          onChange={props.onChange}
        />
    </div>
  );
};

export default Input;