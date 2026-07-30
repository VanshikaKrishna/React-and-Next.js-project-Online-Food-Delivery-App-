import { connectionStr } from "@/app/lib/db";
import { foodSchema } from "@/app/lib/foodsModel";
import { restaurantSchema } from "@/app/lib/restaurantModel";
import mongoose from "mongoose";
import { NextResponse } from "next/server";

export async function GET(request, content) {
    const params = await content.params;
    const id = params.id; 
    console.log("Fetching restaurant ID:", id);
    await mongoose.connect(connectionStr);
    const details = await restaurantSchema.findOne({ _id: id });
    const foodItems = await foodSchema.find({resto_id:id})
    return NextResponse.json({ success: true, details, foodItems });
}