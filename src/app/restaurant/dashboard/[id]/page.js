"use client"
import { useRouter } from "next/navigation";
import { useEffect, useState, use } from "react"; // 1. Added "use" hook

const EditFoodItem = (props) => {
    // 2. Safely unwrap the asynchronous params using React's use()
    const params = use(props.params); 
    const id = params.id;
    
    // console.log(id); // This will now successfully print the ID

    const [name, setName] = useState("");
    const [price, setPrice] = useState("");
    const [path, setPath] = useState("");
    const [description, setDescription] = useState("");
    const [error, setError] = useState(false);
    const router = useRouter();
    
    // 3. Added dependency array [id] to stop the infinite loop
    useEffect(() => {
        if (id) {
            handleLoadFoodItem();
        }
    }, [id]);

    const handleLoadFoodItem = async () => {
        let response = await fetch("http://localhost:3000/api/restaurant/foods/edit/" + id);
        // 4. Added "await" so you get the actual data, not a pending Promise
        const data = await response.json(); 
        
        if (data.success) {
            // 5. Populate your inputs with the database values
            setName(data.results.name || "");
            setPrice(data.results.price || "");
            setPath(data.results.img_path || "");
            setDescription(data.results.description || "");
        }
    };

    const handleEditFoodItem = async () => {
        console.log(name,path,price,description)
        if (!name || !path || !price || !description) {
            setError(true);
            return false;
        } else {
            setError(false);
            // Add your fetch PUT/POST logic here to save changes
        }
        let response = await fetch("http://localhost:3000/api/restaurant/foods/edit/" + id,{
            method:'PUT',
            body:JSON.stringify({name,price,path,description})
        });
        response = await response.json();
        if(response.success){
            // alert("data has been updated");
            router.push('../dashboard')
        }else{
            alert('Data is not updated please try again')
        }
    };

    return (
        <div className="container">
            <h1>Update Food Item</h1>
            <div className="input-wrapper">
                <input className="input-field" type="text" placeholder="Enter food name" value={name} onChange={(e) => setName(e.target.value)} />
                {error && !name && <span className="input-error">Please enter valid name</span>}
            </div>
            <div className="input-wrapper">
                <input className="input-field" type="text" placeholder="Enter price" value={price} onChange={(e) => setPrice(e.target.value)} />
                {error && !price && <span className="input-error">Please enter valid price</span>}
            </div>
            <div className="input-wrapper">
                <input className="input-field" type="text" placeholder="Enter image path" value={path} onChange={(e) => setPath(e.target.value)} />
                {error && !path && <span className="input-error">Please enter valid path</span>}
            </div>
            <div className="input-wrapper">
                <input className="input-field" type="text" placeholder="Enter description" value={description} onChange={(e) => setDescription(e.target.value)} />
                {error && !description && <span className="input-error">Please enter valid description</span>}
            </div>
            <div className="input-wrapper">
               <button onClick={handleEditFoodItem} className="button">Update Food Item</button>
            </div>
            <div className="input-wrapper">
               <button onClick={() => router.push('../dashboard')} className="button">Back to Food Item List</button>
            </div>
        </div>
    );
};

export default EditFoodItem;
