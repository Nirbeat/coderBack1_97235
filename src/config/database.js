import { connect } from "mongoose";

export async function connectToMongo() {
    return await connect("mongodb://localhost:27017/97235");
}