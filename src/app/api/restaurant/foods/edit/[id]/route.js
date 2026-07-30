import { connectionStr } from "@/app/lib/db";
import { foodSchema } from "@/app/lib/foodsModel";
import mongoose from "mongoose";
import { NextResponse } from "next/server";

export async function GET(request, content) {
    // 1. Await params because Next.js params are asynchronous promises
    const { id } = await content.params; 
    let success = false;

    try {
        // 2. Removed deprecated useNewUrlParser option
        await mongoose.connect(connectionStr);
        
        // 3. Fetch data from database
        const results = await foodSchema.findOne({ _id: id });
        
        // 4. Update success status dynamically based on whether record exists
        if (results) {
            success = true;
        }

        return NextResponse.json({ results, success }, { status: 200 });

    } catch (error) {
        // 5. Always include error handling for database failures
        console.error("Database error:", error);
        return NextResponse.json({ results: null, success: false, error: error.message }, { status: 500 });
    }
}

// export async function PUT(request,content){
//     const id =content.params.id;
//     const payload = await request.json();
//     let success = false;
//     await mongoose.connect({connectionStr});
//     const result = await foodSchema.findByIdAndUpdate({_id:id},payload)
//     if(result){
//         success=true
//     }
//     return NextResponse.json({result,success})
// }

export async function PUT(request, { params }) {
  try {
    // 1. Await params properly (Required in newer Next.js versions)
    const { id } = await params; 

    // 2. Safely read the text body first to check if it is empty
    const text = await request.text();
    if (!text) {
      return NextResponse.json(
        { success: false, error: "Request body is empty" },
        { status: 400 }
      );
    }

    // 3. Parse the verified text into JSON
    const payload = JSON.parse(text);

    // 4. Connect to MongoDB (Ensure your connection string variable is correct)
    if (mongoose.connection.readyState === 0) {
      await mongoose.connect(process.env.MONGODB_URI); 
    }

    // 5. Update the document and return the new data
    const result = await foodSchema.findByIdAndUpdate(id, payload, { new: true });

    if (!result) {
      return NextResponse.json(
        { success: false, error: "Document not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({ result, success: true });

  } catch (error) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}
