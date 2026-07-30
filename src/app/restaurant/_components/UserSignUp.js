import { useRouter } from "next/navigation";
import { useState } from "react";

const UserSignUp = (props) => {
    const [name, setName] =useState('');
    const [email, setEmail] =useState('');
    const [password, setPassword] =useState('');
    const [confirmPassword, setConfirmPassword] =useState('');
    const [city, setCity] =useState('');
    const [address, setAddress] =useState('');
    const [mobile, setMobile] =useState('');
    const router = useRouter();

    const handleSignUp= async()=>{
        console.log(name,email,password,confirmPassword,city,address,mobile);
        let response = await fetch("http://localhost:3000/api/user", {
            method:"Post",
            body:JSON.stringify({name,email,password,city,address,mobile})
        });
        response =await response.json();
        
        console.log(response);
        // if(response.success){
        //     // console.log(response);
        //     // alert("user signUp Done")
        //     const {result} = response;
        //     delete result.response;
        //     localStorage.setItem('user', JSON.stringify(result));
        //     router.push('/')     
        // }else{
        //     alert("Failed")
        // }

        if (response.result && response.result._id) { 
            const { result } = response;
            localStorage.setItem('user', JSON.stringify(result));
            if(props?.redirect?.order){
                router.push('/order') 
            }else{
                router.push('/') 
            }   
        } else {
            alert("Failed");
        }
            }
    return (
        <div>
            <div className="input-wrapper">
                <input className="input-field" value={name} onChange={(event)=>setName(event.target.value)} type="text" placeholder="Enter name" />
            </div>
            <div className="input-wrapper">
                <input className="input-field" value={email} onChange={(event)=>setEmail(event.target.value)} type="text" placeholder="Enter email" />
            </div>
            <div className="input-wrapper">
                <input className="input-field" value={password} onChange={(event)=>setPassword(event.target.value)} type="password" placeholder="Enter password" />
            </div>
            <div className="input-wrapper">
                <input className="input-field" value={confirmPassword} onChange={(event)=>setConfirmPassword(event.target.value)} type="password" placeholder="Enter confirm password" />
            </div>
            <div className="input-wrapper">
                <input className="input-field" value={city} onChange={(event)=>setCity(event.target.value)} type="text" placeholder="Enter city" />
            </div>
            <div className="input-wrapper">
                <input className="input-field" value={address} onChange={(event)=>setAddress(event.target.value)} type="text" placeholder="Enter address" />
            </div>
            <div className="input-wrapper">
                <input className="input-field" value={mobile} onChange={(event)=>setMobile(event.target.value)} type="text" placeholder="Enter mobile number" />
            </div>
            <div className="input-wrapper">
               <button onClick={handleSignUp} className="button">SignUp</button>
            </div>
        </div>
    )
}

export default UserSignUp;