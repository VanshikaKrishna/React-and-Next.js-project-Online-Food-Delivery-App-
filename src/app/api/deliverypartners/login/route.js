import { connectionStr } from "@/app/lib/db";
import { deliveryPartnersSchema } from "@/app/lib/deliverypartnersModel";
import mongoose from "mongoose";
import { Romanesco } from "next/font/google";
import { NextResponse } from "next/server";

// export async function POST(request){
//     const payload = await request.json();
//     let success = false;
//     await mongoose.connect(connectionStr);
//     const result = await deliveryPartnersSchema.findOne({mobile:payload.mobile, password:payload.password});
//     if(result){
//         success = true;
//     }
//     return NextResponse.json({result, success})
// }

export async function POST(request){
    const payload = await request.json();
    let success = false;
    
    await mongoose.connect(connectionStr);
    
    // Extract the exact field names being sent from the frontend
    const result = await deliveryPartnersSchema.findOne({
        mobile: payload.loginMobile,    // Maps frontend 'loginMobile' to database 'mobile'
        password: payload.loginPassword // Maps frontend 'loginPassword' to database 'password'
    });
    
    if (result) {
        success = true;
    }
    
    return NextResponse.json({ result, success });
}
