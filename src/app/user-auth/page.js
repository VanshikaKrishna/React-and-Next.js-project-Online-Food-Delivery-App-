"use client"
import { useState } from "react";
import CustomerHeader from "../restaurant/_components/CustomerHeader";
import RestaurantFooter from "../restaurant/_components/RestaurantFooter";
import UserLogin from "../restaurant/_components/UserLogin";
import UserSignUp from "../restaurant/_components/UserSignUp";
import { useSearchParams } from "next/navigation";

const UserAuth = ({props}) => {
    const [login, setLogin] = useState(true);
    const searchParams = useSearchParams();
    console.log("order flag", props)
    const redirectTarget = searchParams.get('redirect'); 
    return (
        <div>
            <CustomerHeader />
            <div className="container">
                <h1>{login?'User Login' : 'User SignUp'}</h1>
                {
                    login?<UserLogin redirect={redirectTarget} />:<UserSignUp redirect={redirectTarget} />
                }
                <button className="button-link" onClick={()=>setLogin(!login)}>
                    {
                        login?'Don not have account? Signup':'Already have account? login'
                    }
                </button>
                
            </div>
            <RestaurantFooter />
        </div>
    )
}

export default UserAuth;