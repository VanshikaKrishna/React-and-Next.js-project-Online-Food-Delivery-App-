import { connectionStr } from "@/app/lib/db";
import { orderSchema } from "@/app/lib/ordersModel";
import { restaurantSchema } from "@/app/lib/restaurantModel";
import mongoose from "mongoose";
import { NextResponse } from "next/server";

// export async function GET(request, content) {
//     const id = content.params.id
//     let success = false; // 1. Original variable created here
    
//     await mongoose.connect(connectionStr);
//     let result = await orderSchema.find({ deliverBoy_id: id });
    
//     if (result && result.length > 0) { // Added .length check for safety
//         let restoData = await Promise.all(
//             result.map(async (item) => {
//                 let restoInfo = {};
//                 restoInfo.data = await restaurantSchema.findOne({ _id: item.resto_id })
//                 restoInfo.amount = item.amount;
//                 restoInfo.status = item.status;
//                 return restoInfo;
//             })
//         )
//         result = restoData;
//         success = true; // 2. REMOVED 'let' HERE so it updates the original variable
//     }

//     return NextResponse.json({ result, success })
// }

export async function GET(request, content) {
    // 1. Await the params object to safely extract the dynamic id
    const params = await content.params;
    const id = params.id;
    
    let success = false; 
    
    await mongoose.connect(connectionStr);
    let result = await orderSchema.find({ deliverBoy_id: id });
    
    if (result && result.length > 0) { 
        let restoData = await Promise.all(
            result.map(async (item) => {
                let restoInfo = {};
                // Added optional chaining (?.) to prevent crashes if a restaurant is deleted
                const restaurant = await restaurantSchema.findOne({ _id: item.resto_id });
                restoInfo.data = restaurant || { name: "Unknown Restaurant", address: "N/A" };
                restoInfo.amount = item.amount;
                restoInfo.status = item.status;
                return restoInfo;
            })
        )
        result = restoData;
        success = true; 
    }

    return NextResponse.json({ result, success });
}

