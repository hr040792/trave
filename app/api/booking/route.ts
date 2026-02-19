import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const { pickupLocation, dropLocation, date, time, vehicle, name, phone, message } = body;

    if (!pickupLocation || !dropLocation || !date || !time || !vehicle || !name || !phone) {
      return NextResponse.json(
        { error: "Missing required fields: pickupLocation, dropLocation, date, time, vehicle, name, phone" },
        { status: 400 }
      );
    }

    const booking = await prisma.booking.create({
      data: {
        pickupLocation: String(pickupLocation).trim(),
        dropLocation: String(dropLocation).trim(),
        date: String(date),
        time: String(time),
        vehicle: String(vehicle),
        name: String(name).trim(),
        phone: String(phone).trim(),
        message: message ? String(message).trim() : null,
      },
    });

    return NextResponse.json({ success: true, id: booking.id }, { status: 201 });
  } catch (error) {
    console.error("Booking API error:", error);
    return NextResponse.json(
      { error: "Failed to save booking. Please try again." },
      { status: 500 }
    );
  }
}
