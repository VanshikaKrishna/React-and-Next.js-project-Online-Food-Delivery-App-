import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

const FoodItemList = () => {
    const [foodItems, setFoodItems] = useState();
    const router=useRouter();
    useEffect(() => {
        loadFoodItem();
    }, []);
    const loadFoodItem = async () => {
        const restaurantData = JSON.parse(localStorage.getItem('restaurantUser'));
        const resto_id = restaurantData._id
        //    console.log(resto_id);
        let response = await fetch("http://localhost:3000/api/restaurant/foods/" + resto_id);

        response = await response.json();
        // console.log(response.result);
        if (response.success) {
            setFoodItems(response.result)
        } else {
            alert("Food item list not loading")
        }
    }

    const deleteFoodItem=async(id)=>{
 console.log(id, 'vanshika')
        let response = await fetch("http://localhost:3000/api/restaurant/foods/" + id,{
            method:'delete'
        });
       
        response = await response.json();
        if(response.success){
            loadFoodItem();
        }else{
            alert("Food item not deleted")
        }
    }
    return (
        <div>
            <h1>Food Item</h1>
            <table>
                <thead>
                    <tr>
                        <td>S.N</td>
                        <td>Name</td>
                        <td>Price</td>
                        <td>Description</td>
                        <td>Image</td>
                        <td>Operations</td>
                    </tr>
                </thead>
                <tbody>
                    {
                        foodItems && foodItems.map((item, key) => (
                            // Using ( ) instead of { } returns this HTML automatically!
                            <tr key={key}>
                                <td>{key + 1}</td>
                                <td>{item.name}</td>
                                <td>{item.price}</td>
                                <td>{item.description}</td>
                                <td>
                                    <img src={item.img_path} alt={item.name} style={{ width: '50px', height: '50px' }} />
                                </td>
                                <td>
                                    <button onClick={()=>router.push('dashboard/'+item._id)}>Edit</button>
                                    <button onClick={()=>deleteFoodItem(item._id)}>Delete</button>
                                </td>
                            </tr>
                        ))
                    }
                </tbody>
            </table>
        </div>
    )
}
export default FoodItemList;