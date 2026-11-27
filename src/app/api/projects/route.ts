import { NextResponse } from "next/server";
import { projects } from "@/lib/projects";

export function GET() {
  return NextResponse.json(projects);
}
