import { useState } from "react"


export default function EventHandlingExample(){
    const[message,changingText]=useState("welcome");
    const changeText=(event)=>{
        const value=event.target.value;
        changingText(value);
    }
    return <>
    <h1>Event Handling Example</h1>
    <input type="text" onChange={changeText} placeholder="Enter any text" />
    <p>{message}</p>
    </>
}