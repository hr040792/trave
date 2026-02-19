import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const { name, phone, serviceType, message } = body;

    if (!name || !phone || !serviceType) {
      return NextResponse.json(
        { error: "Missing required fields: name, phone, serviceType" },
        { status: 400 }
      );
    }

    const contact = await prisma.contact.create({
      data: {
        name: String(name).trim(),
        phone: String(phone).trim(),
        serviceType: String(serviceType),
        message: message ? String(message).trim() : null,
      },
    });

    return NextResponse.json({ success: true, id: contact.id }, { status: 201 });
  } catch (error) {
    console.error("Contact API error:", error);
    return NextResponse.json(
      { error: "Failed to save contact. Please try again." },
      { status: 500 }
    );
  }
}
