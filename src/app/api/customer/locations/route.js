import { connectionStr } from "@/app/lib/db";
import { restaurantSchema } from "@/app/lib/restaurantModel";
import mongoose from "mongoose";
import { NextResponse } from "next/server";

// export async function GET(){
//     await mongoose.connect(connectionStr);
//     let result = await restaurantSchema.find();
//     result = result.map((item)=>item.city.charAt(0).toUpperCase()+item.city.slice(1));

//     result = [...new Set(result.map((item)=>item))]
//     return NextResponse.json({succes:true, result})
// }

export async function GET() {
  await mongoose.connect(connectionStr);
  
  // 1. Fetch only the city field from the database
  const restaurants = await restaurantSchema.find({}, 'city');
  
  // 2. Capitalize the first letter of each city safely
  const capitalizedCities = restaurants.map((item) => {
    if (!item.city) return "";
    return item.city.charAt(0).toUpperCase() + item.city.slice(1).toLowerCase();
  });
  
  // 3. Remove duplicates and filter out empty strings
  const result = [...new Set(capitalizedCities)].filter(Boolean);
  
  return NextResponse.json({ success: true, result });
}
