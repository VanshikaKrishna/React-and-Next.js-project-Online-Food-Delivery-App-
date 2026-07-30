"use client"
import { useState, useEffect } from "react";
import CustomerHeader from "../restaurant/_components/CustomerHeader";
import RestaurantFooter from "../restaurant/_components/RestaurantFooter";
import { DELIVERY_CHARGES, TAX } from "../lib/constant";
import { useRouter } from "next/navigation";

const Page = () => {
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
   const router =useRouter();
    const orderNow=()=>{
        if(JSON.parse(localStorage.getItem('user'))){
            router.push('/order');
        }else{
            router.push('/user-auth?order=true');
        }
          
    }
    return (
        <div>
            <CustomerHeader />
            <div className="food-item-wrapper">
                {
                    cartStorage.length > 0 ? cartStorage && cartStorage.map((item) => (
                        <div className="list-item" key={item._id || item.id}>
                            <div className="list-item-block-1"><img src={item.img_path} style={{ width: '100px' }} alt={item.name} /></div>
                            <div className="list-item-block-2">
                                <div>{item.name}</div>

                                <div className="description">{item.description}</div>
                                {
                                    <button onClick={() => removeFromCart(item._id)}>Remove From cart</button>
                                }
                            </div>
                            <div className="list-item-block-3">Price: {item.price}</div>
                        </div>
                    ))
                        : <h1>No food item added for now</h1>
                }

                <div className="total-wrapper">
                    <div className="block-1">
                        <div className="row">
                            <span>Food Charges:</span>
                            <span>{total}</span>
                        </div>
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
                    </div>
                    <div className="block-2">
                        <button onClick={orderNow}>Order Now</button>
                    </div>
                </div>

            </div>

            <RestaurantFooter />
        </div>
    )
}

export default Page;