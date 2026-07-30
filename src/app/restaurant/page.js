"use client"
import { useState } from "react";
import RestaurantLogin from "./_components/RestaurantLogin";
import RestaurantSignup from "./_components/RestaurantSignup";
import RestaurantHeader from "./_components/RestaurantHeader";
import './style.css'
import RestaurantFooter from "./_components/RestaurantFooter";
const Restaurant = () => {
    const [login, setLogin] = useState(true)
    return (
        <>
            <div className="container">
                <RestaurantHeader />
                <h1>Resturant Login/Signup Page</h1>
                {
                    login ? <RestaurantLogin /> : <RestaurantSignup />
                }
                <div>
                    <button className="button-link" onClick={() => setLogin(!login)}>
                        {login ? "Do not have account? SignUp" : "Already have Account?"}
                    </button>
                </div>
                <RestaurantFooter />
            </div>
        </>
    )
}

export default Restaurant;