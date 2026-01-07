import { useState } from "react";

export default function TaskForm({addTask}){
    const [fieldValue,setValue]=useState("");

    const handleSubmit=(event)=>{
        event.preventDefault();
        console.log('Form Submited',fieldValue);
        addTask(fieldValue);
        setValue("");
    }
    return <>
    <form action="" onSubmit={handleSubmit}>
        <input type="text" placeholder="Add a Task....." 
         onChange={(e)=>setValue(e.target.value)}/>
        <button type="submit" >Add</button>
    </form>
    </>
}