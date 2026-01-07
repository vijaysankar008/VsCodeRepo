import { useState } from "react";
import TaskForm from "./TaskForm";
import TaskList from "./TaskList";

export default function TaskManager(){

    const [tasks,setTasks]=useState([]);

    const addTask=(fieldText)=>{
        const newTask={id:Date.now(),fieldText,completed:false}
        setTasks([...tasks,newTask])
    }

    return <>
        <h1>Task Manager</h1>
        < TaskForm addTask={addTask}/>
        < TaskList tasksList={tasks}/>
    </>
}