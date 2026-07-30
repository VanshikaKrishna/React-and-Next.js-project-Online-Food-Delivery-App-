"use client"
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

const CustomerHeader = (props) => {

  // const userStorage=JSON.parse(localStorage.getItem('user'));
  useEffect(() => {
    // This code only runs in the browser
    const userStorage = localStorage.getItem('user');
    if (userStorage) {
      setUser(JSON.parse(userStorage));
    }
  }, []); 
  // const [user, setUser] = useState(userStorage?userStorage:undefined);
  const [user, setUser] = useState(undefined);

useEffect(() => {
  if (typeof window !== "undefined") {
    const storedUser = localStorage.getItem("user"); // Change "user" to match your actual key
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }
}, []);
  const [cartNumber, setCartNumber] = useState(0);
  const [cartItem, setCartItem] = useState([]);
  const router = useRouter();

  // Load cart from localStorage only when the component mounts on the client
  useEffect(() => {
    const cartStorage = JSON.parse(localStorage.getItem('cart'));
    if (cartStorage) {
      setCartItem(cartStorage);
      setCartNumber(cartStorage.length || 0);
    }
  }, []);

  // Handle cart changes when props.cartData updates
  useEffect(() => {
    if (!props.cartData) return;

    console.log(props, 'vanshika');

    let updatedCart = cartItem ? [...cartItem] : [];

    if (updatedCart.length > 0 && updatedCart[0].resto_id !== props.cartData.resto_id) {
      // Different restaurant, reset cart
      updatedCart = [props.cartData];
    } else {
      // Same restaurant, add new item
      updatedCart.push(props.cartData);
    }

    setCartItem(updatedCart);
    setCartNumber(updatedCart.length);
    localStorage.setItem('cart', JSON.stringify(updatedCart));
  }, [props.cartData]);

  // console.log(userStorage);
   useEffect(()=>{
    if(props.removeCartData){
        let localCartItem = cartItem.filter((item)=>{
            return item._id!=props.removeCartData
        });
        setCartItem(localCartItem);
        setCartNumber(cartNumber-1);
        localStorage.setItem('cart', JSON.stringify(localCartItem))
        if(localCartItem.length==0){
            localStorage.removeItem('cart')
        }
    }
   },[props.removeCartData])

   useEffect(()=>{
    if(props.removeCartData){
      setCartItem([])
      setCartNumber(0);
      localStorage.removeItem('cart');
    }
   },[props.removeCartData])

   const logout=()=>{
    localStorage.removeItem('user');
    router.push('/user-auth')
   }
  return (
    <div className="header-wrapper">
      <div className="logo">
       <img
                    style={{ width: 100 }}
                    src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQEwjxMyA0h7jPtwarVPkSXqlN6oQQfLJHDsVdXtp1uRA&amp;s=10"
                    alt="Restaurant Logo"
                />
      </div>
      <ul>
        <li>
          <Link href="/">Home</Link>
        </li>
        <li>
          {
            user ?
            <>
            
              <Link href="/myprofile">{user?.name}</Link>
            
           <button onClick={logout}>Logout</button>
            </>
            :
          <>
           <Link href="/">Login</Link>
          <Link href="/user-auth">SignUp</Link>
          </>
          }
          <Link href={cartNumber?"/cart":"#"}>Cart({cartNumber ? cartNumber : 0})</Link>
          <Link href="/">Add Restaurant</Link>
          <Link href="/deliverypartner">Delivery Partner</Link>
        </li>
      </ul>
    </div>
  );
};

export default CustomerHeader;
