type Student = {
  _id: string;
  name: string;
  email: string;
  phoneNo: string;
  rollNo: number;
  class: number;
  section: string;
  school: string;
  attendance: number;
};
import { connectToDB } from "@/app/lib/connectToDb";
import client from "@/app/lib/whatsapp";
import studentModel from "@/app/models/student.model";
import { NextRequest, NextResponse } from "next/server";

export async function POST(
  req: NextRequest,
  context: { params: Promise<{ schoolname: string }> },
) {
  try {
    let { schoolname } = await context.params;
    console.log(`School Name : ${schoolname}`);
    if (!schoolname) {
      return NextResponse.json(
        {
          message: "Invalid School Name",
          success: false,
        },
        { status: 400 },
      );
    }
    if (schoolname.toString().trim().length == 0) {
      return NextResponse.json(
        {
          message: "School Name can't be empty",
          success: false,
        },
        { status: 400 },
      );
    }
    const findSchoolName = schoolname.toString().toLowerCase().trim();

    await connectToDB();
    const allStudents = await studentModel.find({ school: findSchoolName });
    if (allStudents.length == 0) {
      return NextResponse.json(
        {
          message: "No students found or Incorrect school name",
          success: false,
        },
        { status: 404 },
      );
    }
    const waitForReady = () =>
      new Promise((resolve) => {
        if (client.info) resolve(true);

        client.once("ready", resolve);
      });

    await waitForReady();
    client.on("ready", () => {
      console.log(`WhatsApp ready`);
    });
    await Promise.all(
      allStudents.map(async (std: Student) => {
        if (std.attendance >= 75) {
          await client.sendMessage(
            `91${std.phoneNo}@c.us`,
            `Hello ${std.name},

We are pleased to inform you that your attendance for Class ${std.class} is currently ${std.attendance}%, which meets the school's attendance requirements. Keep up the excellent work and continue maintaining your regular attendance.

Best wishes,
${std.school}`,
          );
        }
        if (std.attendance < 75 && std.attendance >= 50) {
          await client.sendMessage(
            `91${std.phoneNo}@c.us`,
            `Hello ${std.name},

This is to inform you that your current attendance for Class ${std.class} is ${std.attendance}%, which is below the recommended level of 75%.

We encourage you to attend classes regularly to avoid any academic inconvenience and improve your attendance record.

Regards,
${std.school.toUpperCase()}`,
          );
        }
        if (std.attendance < 50 && std.attendance >= 30) {
          await client.sendMessage(
            `91${std.phoneNo}@c.us`,
            `Hello ${std.name},

Your current attendance for Class ${std.class} is ${std.attendance}%, which is significantly below the required minimum.

As per school policy, a fine of ₹500 has been imposed due to insufficient attendance. You are requested to improve your attendance immediately to avoid further disciplinary action.

Regards,
${std.school.toUpperCase()}`,
          );
        }
        if (std.attendance < 30) {
          await client.sendMessage(
            `91${std.phoneNo}@c.us`,
            `Hello ${std.name},

Your attendance for Class ${std.class} is currently ${std.attendance}%, which is critically low and far below the required standard.

As per school regulations:
• A fine of ₹1000 has been imposed.
• Immediate improvement in attendance is required.
• A parent-teacher meeting has been scheduled, and the presence of a parent/guardian is mandatory.

Kindly contact the school administration at the earliest to discuss the matter.

Regards,
${std.school.toUpperCase()}`,
          );
        }
      }),
    );
    return NextResponse.json(
      {
        message: "All messages sent successfully",
        success: true,
      },
      { status: 200 },
    );
  } catch (error) {
    console.log(error);
    return NextResponse.json({
      message: "Internal Server Error",
      success: true,
    });
  }
}
