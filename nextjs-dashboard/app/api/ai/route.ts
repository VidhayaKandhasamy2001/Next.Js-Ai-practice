import { NextRequest, NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";

const apiKey = process.env.GEMINI_API_KEY;

if (!apiKey) {
  throw new Error("GEMINI_API_KEY is not configured");
}

const genAI = new GoogleGenerativeAI(apiKey);

export async function POST(req: NextRequest) {
  try {
    const { prompt } = await req.json();

    const model = genAI.getGenerativeModel({
      model: "gemini-2.0-flash",
    });

    const result = await model.generateContent(prompt);

    return NextResponse.json({
      response: result.response.text(),
    });

  } catch (error: any) {

    if (error.message?.includes("429")) {
      return NextResponse.json(
        {
          error: "API limit reached. Please wait and try again."
        },
        {
          status: 429
        }
      );
    }

    return NextResponse.json(
      {
        error: "AI request failed"
      },
      {
        status: 500
      }
    );
  }
}