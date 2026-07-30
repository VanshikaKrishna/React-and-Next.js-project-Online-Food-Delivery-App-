import { connectionStr } from "@/app/lib/db";
import { foodSchema } from "@/app/lib/foodsModel";
import mongoose from "mongoose";
import { NextResponse } from "next/server";

export async function GET(request, content) {
    try {
        const params = await content.params;
        const id = params.id;
        console.log(id);
        let success = false;
        await mongoose.connect(connectionStr);
        const result = await foodSchema.find({ resto_id: id });
        if (result) {
            success = true
        }

        return NextResponse.json({ result, success })
    } catch (error) {
        console.error("Database or Server Error:", error);

        return NextResponse.json(
            { success: false, error: "Internal Server Error" },
            { status: 500 }
        );
    }
}

// ADD THIS DELETE FUNCTION BELOW YOUR GET FUNCTION
export async function DELETE(request, content) {
    try {
        const params = await content.params;
        const id = params.id; // This is the food item ID sent in the URL
        console.log("Deleting food item with ID:", id);

        await mongoose.connect(connectionStr);
        
        // Delete the item from MongoDB using its ID
        const result = await foodSchema.findByIdAndDelete(id);

        if (result) {
            return NextResponse.json({ success: true, message: "Food item deleted successfully" });
        } else {
            return NextResponse.json({ success: false, error: "Food item not found" }, { status: 404 });
        }

    } catch (error) {
        console.error("Delete Error:", error);
        return NextResponse.json(
            { success: false, error: "Internal Server Error" },
            { status: 500 }
        );
    }
}