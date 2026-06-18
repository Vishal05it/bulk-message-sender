import mongoose from "mongoose";
import { unique } from "next/dist/build/utils";
const studentSchema = new mongoose.Schema(
  {
    email: {
      type: String,
      match: [
        /^((?!\.)[\w-_.]*[^.])(@\w+)(\.\w+(\.\w+)?[^.\W])$/gim,
        "Invalid email!",
      ],
      unique: [true, "Email already registered"],
      lowercase: true,
      required: [true, "Email is required"],
    },
    name: {
      type: String,
      minlength: [2, "Name must be atleast 2 characters long"],
      required: [true, "Name is required"],
    },
    phoneNo: {
      type: String,
      // unique: [true, "Phone number must be unique"],
      required: [true, "Phone number is required"],
      match: [/^(\+91[\-\s]?)?[6-9]\d{9}$/, "Invalid phone number"],
    },
    rollNo: {
      type: Number,
      unique: [true, "Roll Number must be unique"],
      required: [true, "Roll number is required"],
      minlength: [true, "Roll number must be atleast 5 characters long"],
    },
    class: {
      type: Number,
      required: [true, "Class is required"],
    },
    section: {
      type: String,
      required: [true, "Section is required"],
      enum: ["A", "B", "C", "D", "E"],
    },
    school: {
      type: String,
      minlength: [5, "School Name must be atleast 5 characters long"],
      required: [true, "School Name is required"],
      lowercase: true,
    },
    attendance: {
      type: Number,
      required: [true, "Attendance % is required"],
    },
  },
  { timestamps: true, strict: true },
);
export default mongoose.models.student ||
  mongoose.model("student", studentSchema);
