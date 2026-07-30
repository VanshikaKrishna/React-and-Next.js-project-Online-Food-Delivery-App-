import { useRouter } from "next/navigation";
import { useState } from "react";

const UserLogin = (props) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const router = useRouter();

    const loginHandle =async()=>{
        console.log(email,password);
        let response = await fetch("http://localhost:3000/api/user/login", {
            method:"Post",
            body:JSON.stringify({email,password})
        });
        response =await response.json();
        console.log(response);
         if(response.success){
            const {result} = response;
            delete result.response;
            localStorage.setItem('user', JSON.stringify(result));
            if(props?.redirect?.order){
                router.push('/order') 
            }else{
                router.push('/') 
            }
                
        }else{
            alert("Failed to login. Please try again with valid email and password")
        }

        // if (response.result && response.result._id) { 
        //     const { result } = response;
        //     localStorage.setItem('user', JSON.stringify(result));
        //     router.push('/');     
        // } else {
        //     alert("Failed to login. Please try again with valid email and password");
        // }
    }
    return (
        <div>
            <div className="input-wrapper">
                <input type="text" placeholder="enter email" value={email} onChange={(event)=>setEmail(event.target.value)} className="input-field" />
            </div>
            <div className="input-wrapper">
                <input type="password" placeholder="enter password" value={password} onChange={(event)=>setPassword(event.target.value)} className="input-field" />
                <div className="input-wrapper">
                    <button className="button" onClick={loginHandle}>Login</button>
                </div>
            </div>
        </div>
    )
}

export default UserLogin;