import { NextResponse } from "next/server";
import { db } from "@/db";
import { enquiries } from "@/db/schema";

export const dynamic = "force-dynamic";

type EnquiryPayload = {
  fullName?: string;
  mobile?: string;
  email?: string;
  course?: string;
  learningMode?: string;
  message?: string;
  source?: string;
  consent?: boolean;
};

function clean(value: unknown, max: number) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as EnquiryPayload;

    const fullName = clean(body.fullName, 120);
    const mobile = clean(body.mobile, 30);
    const email = clean(body.email, 180);
    const course = clean(body.course, 160);
    const learningMode = clean(body.learningMode, 40);
    const message = clean(body.message, 2000);
    const source = clean(body.source, 40) || "website";

    if (!fullName || !mobile || !email || !course || !learningMode) {
      return NextResponse.json(
        { ok: false, error: "Please complete all required fields." },
        { status: 400 }
      );
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { ok: false, error: "Please enter a valid email address." },
        { status: 400 }
      );
    }
    if (!/^[+\d][\d\s-]{6,}$/.test(mobile)) {
      return NextResponse.json(
        { ok: false, error: "Please enter a valid mobile number." },
        { status: 400 }
      );
    }
    if (body.consent !== true) {
      return NextResponse.json(
        { ok: false, error: "Please accept the privacy consent to submit your enquiry." },
        { status: 400 }
      );
    }

    await db.insert(enquiries).values({
      fullName,
      mobile,
      email,
      course,
      learningMode,
      message,
      source,
    });

    return NextResponse.json({
      ok: true,
      message:
        "Thank you for your enquiry. It has been recorded for the S.V. Academy team. Current course details will be shared after verification.",
    });
  } catch (error) {
    console.error("Enquiry submission failed:", error);
    return NextResponse.json(
      {
        ok: false,
        error:
          "We could not record your enquiry right now. Please try again in a moment.",
      },
      { status: 500 }
    );
  }
}

export function GET() {
  return NextResponse.json({ ok: true, endpoint: "S.V. Academy enquiry API" });
}