import logo from './logo.svg';
import './App.css';
import Input from './components/Input';
import Task from './components/Task';
import Button from './components/Button';
import { useState, useEffect } from 'react';



function App() {

  const [tasks, setTasks] = useState(() => {
  const savedTasks = localStorage.getItem("myTasks");
  return savedTasks ? JSON.parse(savedTasks) : [
    { id: 1, title: "Learn React State", completed: false },
    { id: 2, title: "Build a To-Do List", completed: false },
  ];
});


   useEffect(() => {
    localStorage.setItem("myTasks", JSON.stringify(tasks));
    }, [tasks]);

  const[inputValue, setInputValue] = useState("");
  const toggleComplete = (id) => {
    setTasks(
      tasks.map((task) => task.id === id ? { ...task, completed: !task.completed } : task)
    );
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  return (
    <div className="App">
      <h2>Total tasks: {tasks.length}</h2>
        <h2>Completed tasks: {tasks.filter(task => task.completed).length}</h2>
      <Input 
      value={inputValue} 
      onChange={(e) =>setInputValue(e.target.value)} 
      />
      <Button 
  text="Add Task" 
  onClick={() => {
    if (inputValue.trim() !== "") {
      setTasks([...tasks, { id: Date.now(), title: inputValue, completed: false }]);
      setInputValue("");
    }
  }} 
/>
        
      
      {tasks.map((task) => (
        <Task id={task.id} title={task.title}
        completed={task.completed}
        toggleComplete ={toggleComplete}
        deleteTask={deleteTask}
        />
      ))}

      <h1> To do list Page</h1>
    </div>
  );
}

export default App;
