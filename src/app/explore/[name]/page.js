"use client";

import CustomerHeader from "@/app/restaurant/_components/CustomerHeader";
import RestaurantFooter from "@/app/restaurant/_components/RestaurantFooter";
import { useEffect, useState, use } from "react";

const Page = (props) => {

    const params = use(props.params);
    const searchParams = use(props.searchParams);

    const name = decodeURIComponent(params.name);
    const id = searchParams.id;
    
    const [restaurantDeatils, setRestaurantDetails] = useState();
    const [foodItems, setFoodItems] = useState([]);
    const [cartData, setCartData] = useState();
    
    // 1. Initialize states safely as empty arrays to avoid server errors
    const [cartStorage, setCartStorage] = useState([]);
    const [cartIds, setCartIds] = useState([]);
    const [isMounted, setIsMounted] = useState(false);
    const [removeCartData, setRemoveCartData] = useState();

    // 2. Load localStorage safely only on the client side
    useEffect(() => {
        setIsMounted(true);
        const localData = localStorage.getItem('cart');
        if (localData) {
            try {
                const parsedCart = JSON.parse(localData);
                if (Array.isArray(parsedCart)) {
                    setCartStorage(parsedCart);
                    setCartIds(parsedCart.map((item) => item._id));
                }
            } catch (error) {
                console.error("Error parsing cart from localStorage:", error);
            }
        }
    }, []);

    useEffect(() => {
        if (id) {
            loadRestaurantsDetails(id);
        }
    }, [id]);

    console.log(cartIds);

    const loadRestaurantsDetails = async (restaurantId) => {
        console.log("Fetching restaurant with ID:", restaurantId);
        let response = await fetch("http://localhost:3000/api/customer/" + restaurantId);
        response = await response.json();
        console.log(response);
        if (response.success) {
            setRestaurantDetails(response.details);
            setFoodItems(response.foodItems);
        }
    };

    // 3. Fixed state mutation and typo (item,_id -> item._id)
    const addToCart = (item) => {
        setCartData(item);
        
        // Add new item id using spread operator to trigger state re-render
        const updatedIds = [...cartIds, item._id];
        setCartIds(updatedIds);

        // Update cartStorage state and sync back to localStorage
        const updatedStorage = [...cartStorage, item];
        setCartStorage(updatedStorage);
        localStorage.setItem('cart', JSON.stringify(updatedStorage));
        setRemoveCartData();
    };
    
    const removeFromCart=(id)=>{
      setRemoveCartData(id);
      var localIds=cartIds.filter(item=>item!=id);
      setCartData()
      setCartIds(localIds);
    }
    return (
        <div>
            <CustomerHeader cartData={cartData} removeCartData ={removeCartData}/>
            <div className="restaurant-page-banner">
                <h1>{name}</h1>
            </div>
            <div className="detail-wrapper">
                <h3>Contact: {restaurantDeatils?.contact}</h3>
                <h3>City: {restaurantDeatils?.city}</h3>
                <h3>Address: {restaurantDeatils?.address}</h3>
                <h3>Email: {restaurantDeatils?.email}</h3>
            </div>
            <div className="food-item-wrapper">
                {
                    foodItems.length > 0 ? foodItems && foodItems.map((item) => (
                        <div className="list-item" key={item._id || item.id}>
                            <div><img src={item.img_path} style={{ width: '100px' }} alt={item.name} /></div>
                            <div>
                                <div>{item.name}</div>
                                <div>{item.price}</div>
                                <div className="description">{item.description}</div>
                                {
                                    // 4. Use mounting guard to prevent server/client HTML mismatches
                                    !isMounted ? (
                                        <button disabled>Loading...</button>
                                    ) : cartIds.includes(item._id) ? (
                                        <button onClick={()=>removeFromCart(item._id)}>Remove From cart</button>
                                    ) : (
                                        <button onClick={() => addToCart(item)}>Add to cart</button>
                                    )
                                }
                            </div>
                        </div>
                    ))
                    : <h1>No food item added for now</h1>
                }
            </div>
            <RestaurantFooter />
        </div>
    );
};

export default Page;
