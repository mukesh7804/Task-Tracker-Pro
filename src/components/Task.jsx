import React from "react";

const Task = (props) => {
  return (
    <div className="task">
      <h3 style={{ textDecoration: props.completed ? "line-through" : "none", color: props.completed ? "gray" : "black" }}>
        {props.title}
      </h3>
      <div>
        <input 
          type="checkbox" 
          checked={props.completed} 
          onChange={() => props.toggleComplete(props.id)} 
        />
        <button className="btn" onClick={() => props.deleteTask(props.id)}>Delete</button>
      </div>
    </div>
  );
};

export default Task;