import { NextResponse } from "next/server"; import { getProperties } from "@/lib/data"; export async function GET(){ return NextResponse.json(getProperties()); }
