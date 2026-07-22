import { useState } from "react"
import { loginSuccess } from "../redux/authSlice";
import { Navigate, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";

export default function LoginComp(){

    const[username,setUsername] = useState("");
    const[password,setPassword] = useState("");
    const [msg,setMsg] = useState("")
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const handleSubmit = (e) =>{
        e.preventDefault();
        const reqoptions = {
            method:"POST",
            headers:{
                "content-type":"application/json"
            },
            body: JSON.stringify({
                username : username,
                password : password
            })

        };
        
        fetch("http://localhost:9000/login",reqoptions)
            .then(resp => {
                if(resp.status === 200)
                {
                    return resp.json()
                }
                else if(resp.status === 404)
                {
                    setMsg("Wrong userid/password")
                    return {}
                }
            })
            .then(data => {
                console.log(JSON.stringify(data))
                dispatch(loginSuccess({user:data.user,token: data.token}))
                if(data.user.role === 2){
                    //navigate admin dashboard
                    navigate("/user")
                }
                else if(data.user.role === 1){
                    //navigate user dashboard
                    navigate("/admin")
                }


            })
    }
    return(
        <>
            <h1>Login Form</h1>
            <form>
                Enter username: <input type="text" name="username"
                value={username} onChange={(e)=>{setUsername(e.target.value)}}/>
                <br />
                Enter password: <input type="text" name="password"
                value={password} onChange={(e)=>{setPassword(e.target.value)}}/>
                <br />
                <input type="submit" value="LOGIN"
                onClick={handleSubmit}/>
            </form>
            <p>{msg}</p>
            <p>{username}</p>
            <p>{password}</p>
        </>
    )
}