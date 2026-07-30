'use client'
import { useEffect, useState } from "react";
import DeliveryHeader from "../DeliveryHeader";
import DeliverHeader from "../DeliveryHeader";
import { useRouter } from "next/navigation";

const Page = ()=>{
    const router = useRouter();

    const [myOrder, setMyOrder] = useState([]);
    
        useEffect(() => {
            getMyOrders();
        }, [])
    
        const getMyOrders = async () => {
          const deliveryData = JSON.parse(localStorage.getItem('delivery'));
          console.log(deliveryData)
            let response = await fetch('http://localhost:3000/api/deliverypartners/orders/'+deliveryData._id);
            response = await response.json();
            console.log(response, 'hi');
            if (response.success) {
                setMyOrder(response.result)
            }
        }
    
        console.log(myOrder, 'kkk');
    
    useEffect(()=>{
          const delivery = JSON.parse(localStorage.getItem('delivery'));
          if(!delivery){
           router.push('/deliverypartner')
          }
        },[])
    return(
        <div>
            <DeliveryHeader />
            <h1>My Order List</h1>
             {/* Added explicit return and a unique key to fix the map loop */}
            {
                myOrder.map((item, index) => {
                    return (
                        <div style={{ marginLeft: 'auto', marginRight: 'auto' }}className="restaurant-wrapper" key={item._id || index}>
                            <h4>Name: {item.data.name}</h4>
                            <div>Amount:{item.amount}</div>
                            <div>Address:{item.data.address}</div>
                            <div>Status:{item.status}</div>
                             <div>Update Status:
                                <select>
                                    <option>confirm</option>
                                    <option>On the way</option>
                                    <option>Delivered</option>
                                    <option>Failed to Delivery</option>
                                </select>
                             </div>
                        </div>
                    )
                })
            }
        </div>
    )
}

export default Page;