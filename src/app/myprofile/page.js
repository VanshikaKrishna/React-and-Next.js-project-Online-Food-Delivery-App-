'use client'
import { useEffect, useState } from "react";
import CustomerHeader from "../restaurant/_components/CustomerHeader";
import RestaurantFooter from "../restaurant/_components/RestaurantFooter";

const Page = () => {
    const [myOrder, setMyOrder] = useState([]);

    useEffect(() => {
        getMyOrders();
    }, [])

    const getMyOrders = async () => {
      const userStorage = JSON.parse(localStorage.getItem('user'));
        let response = await fetch('http://localhost:3000/api/order?id='+userStorage._id);
        response = await response.json();
        console.log(response, 'hi');
        if (response.success) {
            setMyOrder(response.result)
        }
    }

    console.log(myOrder, 'hjghjhguk');

    return (
        <div>
            <CustomerHeader />
            {/* Added explicit return and a unique key to fix the map loop */}
            {
                myOrder.map((item, index) => {
                    return (
                        <div style={{ marginLeft: 'auto', marginRight: 'auto' }}className="restaurant-wrapper" key={item._id || index}>
                            <h4>Name: {item.data.name}</h4>
                            <div>Amount:{item.amount}</div>
                            <div>Address:{item.data.address}</div>
                            <div>Status:{item.status}</div>
                        </div>
                    )
                })
            }
            <RestaurantFooter />
        </div>
    )
}

export default Page;
