import { connectionStr } from "@/app/lib/db";
import { restaurantSchema } from "@/app/lib/restaurantModel";
import mongoose from "mongoose";
import { NextResponse } from "next/server";

export async function GET(request) {
  let queryParams = request.nextUrl.searchParams;
  let filter = {};

  // 1. Check for location parameter
  if (queryParams.get("location")) {
    let city = queryParams.get("location");
    filter.city = { $regex: new RegExp(city, 'i') };
  }

  // 2. Check for restaurant parameter independently (No 'else')
  if (queryParams.get("restaurant")) {
    let name = queryParams.get("restaurant");
    filter.name = { $regex: new RegExp(name, 'i') };
  }

  // 3. Connect and query
  await mongoose.connect(connectionStr);
  let result = await restaurantSchema.find(filter);

  // 4. Return the data payload to the client
  return NextResponse.json({ success: true, data: result });
}

