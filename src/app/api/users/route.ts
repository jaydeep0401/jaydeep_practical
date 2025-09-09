import { userData } from "@/utils/db";
import { NextResponse } from "next/server";

// export async  function GET(){
//     return NextResponse.json({firstName: "jaydeep",lastName:"gajera"},{status:201})
// }

export async function GET(){
    const data = userData
    return NextResponse.json(data, {status:200})
}
export async function POST(request: any){
    const payload = await request.json()
console.log(payload.name)
    if(!payload.name){
        return NextResponse.json({result:"please give me a required field"})
    }
    return NextResponse.json({result:"User created"})
}