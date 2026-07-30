"use client"
import { useState, useEffect } from "react";
import CustomerHeader from "../restaurant/_components/CustomerHeader";
import RestaurantFooter from "../restaurant/_components/RestaurantFooter";
import { DELIVERY_CHARGES, TAX } from "../lib/constant";
import { useRouter } from "next/navigation";

const Page = () => {
    // const [userStorage, setUserStorage] = useState(JSON.parse(localStorage.getItem('user')));
    const [userStorage, setUserStorage] = useState(() => {
        if (typeof window !== 'undefined') {
            return JSON.parse(localStorage.getItem('user'));
        }
        return null;
        });

    // const [cartStorage, setCartStorage] = useState(JSON.parse(localStorage.getItem('cart')));
    const [cartStorage, setCartStorage] = useState([]);
    //     const [total]=useState(()=>cartStorage.length==1?cartStorage[0].price:cartStorage.reduce((a,b)=>{
    // return a.price + b.price
    //     }))
    const total = cartStorage.reduce((accumulator, currentItem) => {
        return accumulator + currentItem.price;
    }, 0); // <-- 0 is the initial value that prevents the crash

    console.log(total)
    useEffect(() => {
        const savedCart = localStorage.getItem('cart');
        if (savedCart) {
            setCartStorage(JSON.parse(savedCart));
        }
    }, []);

    const [removeCartData, setRemoveCartData] = useState(false);
    const router = useRouter();
    // useEffect(()=>{
    //     if(!total){
    //        router.push('/')
    //     }
    // }, [total])
    const orderNow=async()=>{
        let user_id=JSON.parse(localStorage.getItem('user'))._id;
        let city=JSON.parse(localStorage.getItem('user')).city;
         console.log(city);
        let cart = JSON.parse(localStorage.getItem('cart'));
        let resto_id = cart[0].resto_id;
        let foodItemIds = cart?.map((item) => item._id).toString() || "";
        let deliverBoyResponse = await fetch('http://localhost:3000/api/deliverypartners/'+city);
        deliverBoyResponse = await deliverBoyResponse.json();

        // console.log(deliverBoyResponse);
        let deliveryBoyIds=deliverBoyResponse.result.map((item)=>item._id);
        let deliverBoy_id = deliveryBoyIds[Math.floor(Math.random()*deliveryBoyIds.length)]
          if(!deliverBoy_id){
            alert("Delivery partner not availbale for this location");
            return false;
          }
        // console.log(deliverBoy_id);
        // return false;
       
       
        //  console.log(cart[0].resto_id)
        let collection = {
            user_id,
            foodItemIds,
            deliverBoy_id,
            status:'confirm',
            resto_id,
            amount:total+DELIVERY_CHARGES + (total * TAX / 100),
        }
        //  console.log(collection, 'hiii');
        let response = await fetch('http://localhost:3000/api/order',{
            method:'POST',
            body:JSON.stringify(collection)
        })
        response = await response.json();
        // console.log(response, 'hello');
        if(response.success){
            alert("order confirmed")
            setRemoveCartData(true)
            router.push('myprofile')
        }else{
            alert("order failed")
        }

        // console.log(collection);
    }
    return (
        <div>
            <CustomerHeader removeCartData={removeCartData}/>
      
                <div className="total-wrapper">
                    <div className="block-1">
                        <h2>User Details</h2>
                        <div className="row">
                            <span>Name</span>
                            <span>{userStorage?.name}</span>
                        </div>
                        <div className="row">
                            <span>address</span>
                            <span>{userStorage?.address}</span>
                        </div>
                        <div className="row">
                            <span>Mobile Number</span>
                            <span>{userStorage?.mobile}</span>
                        </div>
                        <h2>Amount Details</h2>
                        <div className="row">
                            <span>Tax:</span>
                            <span>{total * TAX / 100}</span>
                        </div>
                        <div className="row">
                            <span>Delivery Charges:</span>
                            <span>{DELIVERY_CHARGES}</span>
                        </div>
                        <div className="row">
                            <span>Total Amount:</span>
                            <span>{total + DELIVERY_CHARGES + (total * TAX / 100)}</span>
                        </div>
                        <h2>Payment Methods</h2>
                        <div className="row">
                            <span>Cash on Delivery</span>
                            <span>{total + DELIVERY_CHARGES + (total * TAX / 100)}</span>
                        </div>
                    </div>
                    <div className="block-2">
                        <button onClick={orderNow}>Place your order Now</button>
                    </div>
                </div>

          

            <RestaurantFooter />
        </div>
    )
}

export default Page;