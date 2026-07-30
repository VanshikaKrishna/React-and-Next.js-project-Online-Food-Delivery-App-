"use client"
import Image from "next/image";
import styles from "./page.module.css";
import CustomerHeader from "./restaurant/_components/CustomerHeader";
import RestaurantFooter from "./restaurant/_components/RestaurantFooter";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function Home() {
  const [location, setLocation] = useState([]);
  const [restaurants, setRestaurants] = useState([]);
  const [selectLocation, setSelectLocation] = useState('');
  const [searchRestaurant, setSearchRestaurant] = useState('');
  const router = useRouter(); // 1. State for name input

  useEffect(() => {
    loadLocation();
    loadRestaurants('', ''); // Initial load with empty parameters
  }, [])

  const loadLocation = async () => {
    let response = await fetch("http://localhost:3000/api/customer/locations");
    response = await response.json();
    if (response.success) {
      setLocation(response.result);
    }
  }

  // 2. Fixed URL logic using URLSearchParams to handle multiple filters cleanly
  const loadRestaurants = async (loc, name) => {
    const queryParams = new URLSearchParams();
    
    if (loc) queryParams.append('location', loc);
    if (name) queryParams.append('restaurant', name);

    let url = `http://localhost:3000/api/customer?${queryParams.toString()}`;
    
    let response = await fetch(url);
    response = await response.json();

    if (response.success || response.sucess) {
      setRestaurants(response.data || []);
    }
  }

  // 3. Updated handler to pass current location and existing restaurant search
  const handleLocationChange = (event) => {
    const nextLocation = event.target.value;
    setSelectLocation(nextLocation);
    loadRestaurants(nextLocation, searchRestaurant);
  };

  // 4. Added handler for text input typing changes
  const handleRestaurantChange = (event) => {
    const nextName = event.target.value;
    setSearchRestaurant(nextName);
    loadRestaurants(selectLocation, nextName);
  };

  return (
    <div>
      <main>
        <CustomerHeader />
        <div className="main-page-banner">
          <h1>Food Delivery App</h1>
          <div className="input-wrapper">
            <select
              className="select-input"
              value={selectLocation}
              onChange={handleLocationChange}
              style={{ color: 'black' }}
            >
              {/* Changed from disabled to acting as an 'All' reset switch */}
              <option value="">Select Place (All)</option>
              {location && location.map((item, index) => (
                <option key={index} value={item}>
                  {item}
                </option>
              ))}
            </select>
            <input
              type="text"
              className="search-input"
              placeholder="Enter Food or Restaurant name"
              value={searchRestaurant}         // Controlled component binding
              onChange={handleRestaurantChange} // Triggers search on type
              style={{ color: 'black' }}
            />
          </div>
        </div>
        <div className="restaurant-list-container">
          {
            restaurants && restaurants.map((item) => (
              <div onClick={()=>router.push('explore/'+item.name+"?id="+item._id)} className="restaurant-wrapper" key={item._id}>
                <div className="heading-wrapper">
                  <h3>{item.name}</h3>
                  <h5>Contact: {item.contact}</h5>
                </div>
                <div className="address-wrapper">
                    <div>{item.city},</div>
                    <div className="address">{item.address}, Email: {item.email}</div>
                </div>
              </div>
            ))
          }
        </div>
        <RestaurantFooter />
      </main>
    </div>
  );
}
