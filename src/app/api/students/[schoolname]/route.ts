import { connectToDB } from "@/app/lib/connectToDb";
import studentModel from "@/app/models/student.model";
import mongoose from "mongoose";
import { NextRequest, NextResponse } from "next/server";

export async function GET(
  req: NextRequest,
  context: { params: Promise<{ schoolname: string }> },
) {
  try {
    let { schoolname } = await context.params;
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
    return NextResponse.json(
      {
        message: `All students of ${schoolname} found`,
        success: true,
        allStudents,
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
export async function POST(req: NextRequest) {
  try {
    await connectToDB();
    let insertStudents = await studentModel.create([
      {
        email: "aarav.sharma@gmail.com",
        name: "Aarav Sharma",
        phoneNo: 9876543210,
        rollNo: 10001,
        class: 10,
        section: "A",
        school: "green valley public school",
        attendance: 96,
      },
      {
        email: "diya.verma@gmail.com",
        name: "Diya Verma",
        phoneNo: 9123456781,
        rollNo: 10002,
        class: 10,
        section: "B",
        school: "green valley public school",
        attendance: 92,
      },
      {
        email: "vivaan.singh@gmail.com",
        name: "Vivaan Singh",
        phoneNo: 9345678912,
        rollNo: 10003,
        class: 9,
        section: "A",
        school: "green valley public school",
        attendance: 89,
      },
      {
        email: "anaya.gupta@gmail.com",
        name: "Anaya Gupta",
        phoneNo: 9567891234,
        rollNo: 10004,
        class: 9,
        section: "C",
        school: "green valley public school",
        attendance: 95,
      },
      {
        email: "aditya.yadav@gmail.com",
        name: "Aditya Yadav",
        phoneNo: 9789123456,
        rollNo: 10005,
        class: 8,
        section: "D",
        school: "green valley public school",
        attendance: 87,
      },
      {
        email: "kiara.mishra@gmail.com",
        name: "Kiara Mishra",
        phoneNo: 9987654321,
        rollNo: 10006,
        class: 8,
        section: "E",
        school: "green valley public school",
        attendance: 94,
      },
      {
        email: "laksh.joshi@gmail.com",
        name: "Laksh Joshi",
        phoneNo: 9234567891,
        rollNo: 10007,
        class: 7,
        section: "B",
        school: "green valley public school",
        attendance: 91,
      },
      {
        email: "siya.agarwal@gmail.com",
        name: "Siya Agarwal",
        phoneNo: 9456789123,
        rollNo: 10008,
        class: 7,
        section: "C",
        school: "green valley public school",
        attendance: 98,
      },
      {
        email: "krish.patel@gmail.com",
        name: "Krish Patel",
        phoneNo: 9678912345,
        rollNo: 10009,
        class: 6,
        section: "D",
        school: "green valley public school",
        attendance: 85,
      },
      {
        email: "myra.saxena@gmail.com",
        name: "Myra Saxena",
        phoneNo: 9891234567,
        rollNo: 10010,
        class: 6,
        section: "A",
        school: "green valley public school",
        attendance: 97,
      },
    ]);
    if (insertStudents) {
      return NextResponse.json(
        {
          message: "Dummy students added successfully",
          success: true,
          insertStudents,
        },
        { status: 200 },
      );
    }
  } catch (error) {
    console.log(error);
    if (error instanceof mongoose.Error.ValidationError) {
      let messages = Object.values(error.errors).map((err) => err.message);
      return NextResponse.json(
        {
          message: messages[0],
          success: false,
        },
        { status: 400 },
      );
    }
    return NextResponse.json(
      {
        message: "Internal Server Error",
        success: false,
      },
      { status: 500 },
    );
  }
}
