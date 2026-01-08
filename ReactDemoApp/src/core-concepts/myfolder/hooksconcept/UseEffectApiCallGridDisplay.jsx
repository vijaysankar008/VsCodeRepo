/* eslint-disable react-hooks/set-state-in-effect */
import { useEffect, useState } from "react";


export default function UseEffectExample(){
    const[data,setData]=useState(null);
    const[loading,setLoading]=useState(false);
    const[error,setError]=useState(null);

    function fetchPosts(){
        setLoading(true);
        fetch('https://jsonplaceholder.typicode.com/posts')
        .then((response)=>response.json())
        .then((data)=>{
            setData(data)
            setLoading(false);
        })
        .catch((error)=>{
            setError(error)
            setLoading(false);
        })
    }

    useEffect(()=>{
        fetchPosts();
    },[])

    if(loading) return <div>Loading.....</div>
    if(error) return <div>{error.message}</div>
    return <div>
        <h2>Fetched Data:</h2>
        <ul>
            {data&&data.map((item)=>{
               return <li key={item.id}>
                    <h2>{item.title}</h2>
                </li>
            })}
        </ul>
    </div>
}