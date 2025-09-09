import { userData } from "@/utils/db";
import { NextResponse } from "next/server";


export async function GET(req:unknown, res:any) {
    const { id } = await res.params
    const userDetailData = userData.filter((item) => item.id == id)

    return NextResponse.json(userDetailData.length == 0 ? "Not Found": { result: userDetailData[0]})
}