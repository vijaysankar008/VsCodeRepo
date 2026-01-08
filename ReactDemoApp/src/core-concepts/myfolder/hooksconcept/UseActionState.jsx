import {useActionState} from "react";

export default function UseActionState(){

    async function submitForm(previousState, formdata) {
        await new Promise((res)=>setTimeout(res,5000));
        if(formdata.get("username")=="vijay" && formdata.get("password")=="12345")
            return "Login Success"
        else
            return "InValidCredentials"
    }

    const[state,formAction,isPending]=useActionState(submitForm,"Fill the form fields")

    return <div>
        <h2> UseActionState </h2>
        <form action={formAction}>
            <div style= {{display:"flex", flexDirection:"column"}}>
                <label htmlFor="">UserName 
                    <input type="text" name="username" />
                </label>
                <label htmlFor="">Password 
                    <input type="password" name="password" />
                </label>
                <button type="submit">Submit</button>
            </div>
            <p>{isPending ? "Loading...":state}</p>
        </form>
    </div>
}