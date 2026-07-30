'use client'
import { useEffect, useState } from "react";
import DeliveryHeader from "../DeliveryHeader";
import { useRouter } from "next/navigation";

const Page = () => {

    const [loginMobile, setLoginMobile] = useState('');
    const [loginPassword, setLoginPassword] = useState('');

    const [name, setName] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [city, setCity] = useState('');
    const [address, setAddress] = useState('');
    const [mobile, setMobile] = useState('');
    const router = useRouter();

    useEffect(()=>{
      const delivery = JSON.parse(localStorage.getItem('delivery'));
      if(delivery){
       router.push('/deliverydashboard')
      }
    },[])

    const handleSignUp = async () => {
        console.log(name, password, confirmPassword, city, address, mobile);
        let response = await fetch("http://localhost:3000/api/deliverypartners/signup", {
            method: "Post",
            body: JSON.stringify({ name, mobile, password, city, address })
        });
        response = await response.json();

        console.log(response, 'hhhhhhh');
        if (response.result && response.result._id) {
            const { result } = response;
            localStorage.setItem('delivery', JSON.stringify(result));
            // alert("success")
            router.push('deliverydashboard')
        } else {
            alert("Failed");
        }
    }


    const loginHandle = async () => {
        console.log(loginMobile, loginPassword);
        let response = await fetch("http://localhost:3000/api/deliverypartners/login", {
            method: "Post",
            body: JSON.stringify({ loginMobile, loginPassword })
        });
        // console.log(response, 'vanshika');
        response = await response.json();
        // console.log(response, 'sinha');
        if (response.success) {
            const { result } = response;
            delete result.response;
            localStorage.setItem('delivery', JSON.stringify(result));
        //  alert('logged In')
        router.push('deliverydashboard')

        } else {
            alert("Failed to login. Please try again with valid email and password")
        }
    }

    return (
        <div>
            <DeliveryHeader />
            <h2>Delivery Partner</h2>
            <div className="auth-container">
                <div className="login-wrapper">
                    <h3>Login</h3>
                    <div className="input-wrapper">
                        <input type="text" placeholder="enter mobile" value={loginMobile} onChange={(event) => setLoginMobile(event.target.value)} className="input-field" />
                    </div>
                    <div className="input-wrapper">
                        <input type="password" placeholder="enter password" value={loginPassword} onChange={(event) => setLoginPassword(event.target.value)} className="input-field" />
                        <div className="input-wrapper">
                            <button className="button" onClick={loginHandle}>Login</button>
                        </div>
                    </div>
                </div>
                <div className="signup-wrapper">
                    <h3>Signup</h3>
                    <div className="input-wrapper">
                        <input className="input-field" value={name} onChange={(event) => setName(event.target.value)} type="text" placeholder="Enter name" />
                    </div>
                    <div className="input-wrapper">
                        <input className="input-field" value={mobile} onChange={(event) => setMobile(event.target.value)} type="text" placeholder="Enter mobile number" />
                    </div>
                    <div className="input-wrapper">
                        <input className="input-field" value={password} onChange={(event) => setPassword(event.target.value)} type="password" placeholder="Enter password" />
                    </div>
                    <div className="input-wrapper">
                        <input className="input-field" value={confirmPassword} onChange={(event) => setConfirmPassword(event.target.value)} type="password" placeholder="Enter confirm password" />
                    </div>
                    <div className="input-wrapper">
                        <input className="input-field" value={city} onChange={(event) => setCity(event.target.value)} type="text" placeholder="Enter city" />
                    </div>
                    <div className="input-wrapper">
                        <input className="input-field" value={address} onChange={(event) => setAddress(event.target.value)} type="text" placeholder="Enter address" />
                    </div>
                    <div className="input-wrapper">
                        <button onClick={handleSignUp} className="button">SignUp</button>
                    </div>
                </div>
            </div>
        </div>
    )
}
export default Page;