"use client"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";

const RestaurantHeader = () => {
    const [details, setDetails] = useState();
    const router = useRouter();
    const pathName = usePathname();
    useEffect(()=>{
       let data = localStorage.getItem("restaurantUser");
       if(!data && pathName == "/restaurant/dashboard"){
         router.push("/restaurant")
       }else if(data && pathName == "/restaurant"){
        router.push("/restaurant/dashboard");
       }
       else{
        setDetails(JSON.parse(data))
       }
    }, []) 

    const logout=()=>{
        localStorage.removeItem("restaurantUser");
        router.push("/restaurant")
    }
    return (
        // <div className='header-wrapper'>
        //     <div className="logo">
        //         <img style={{ width: 100 }} src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQEwjxMyA0h7jPtwarVPkSXqlN6oQQfLJHDsVdXtp1uRA&amp;s=10" />
        //         <ul>
        //             <li>
        //                 <Link href="/">Home</Link>
        //             </li>
        //             <li>
        //                 <Link href="/">Login/SignUp</Link>
        //             </li>
        //             <li>
        //                 <Link href="/">Profile</Link>
        //             </li>
        //         </ul>
        //     </div>
        // </div>
         <div className="header-wrapper">
            {/* Logo container stays on the left */}
            <div className="logo">
                <img 
                    style={{ width: 100 }} 
                    src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQEwjxMyA0h7jPtwarVPkSXqlN6oQQfLJHDsVdXtp1uRA&amp;s=10" 
                    alt="Restaurant Logo"
                />
            </div>

            {/* Navigation links move to the right */}
            <nav className="nav-menu">
                <ul>
                    <li><Link href="/">Home</Link></li>
                    {
                        details && details.name ? 
                        <>
                        <li><button onClick={logout}>Logout</button></li>
                        <li><Link href="/">Profile</Link></li>
                        </>
                        :<li><Link href="/">Login/SignUp</Link></li>
                    }
                    
                    
                </ul>
            </nav>
        </div>
    )
}
export default RestaurantHeader;