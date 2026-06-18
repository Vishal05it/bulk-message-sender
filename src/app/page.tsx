"use client";
import Image from "next/image";
import { useState } from "react";
import { errorEmitter, successEmitter } from "./utils/emitter";
import ButtonLoader from "./components/ButtonLoader";

export default function Home() {
  const [schoolName, setSchoolName] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);

  const sendMessages = async () => {
    if (!schoolName.trim()) {
      errorEmitter("Please enter a school name.");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(`/api/message/${schoolName}`, {
        method: "POST",
      });

      const msgData = await response.json();
      // console.log(msgData);
      if (msgData.success) {
        successEmitter(msgData.message);
      } else errorEmitter(msgData.message);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <main className="min-h-screen bg-linear-to-br from-green-50 to-blue-50 flex items-center justify-center p-6">
        <div className="w-full max-w-lg bg-white rounded-3xl shadow-2xl p-8">
          <div className="text-center">
            <div className="text-6xl mb-4">📱</div>

            <h1 className="text-3xl font-bold text-gray-800">
              Bulk WhatsApp Messenger
            </h1>

            <p className="text-gray-500 mt-2">
              Send attendance updates to all students of a school.
            </p>
          </div>
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              await sendMessages();
            }}
          >
            <div className="mt-8">
              <label className="block text-gray-700 font-medium mb-2">
                School Name
              </label>

              <input
                type="text"
                value={schoolName}
                required
                onChange={(e) => setSchoolName(e.target.value)}
                placeholder="Enter school name..."
                className="w-full border-2 text-black border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-green-500 transition"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className={`w-full mt-6 py-3 rounded-xl text-white font-semibold transition ${
                loading
                  ? "bg-gray-400 cursor-not-allowed"
                  : "bg-green-600 hover:bg-green-700"
              }`}
            >
              {loading ? (
                <>
                  <div className="flex gap-2 items-center justify-center">
                    Sending Messages... <ButtonLoader />
                  </div>
                </>
              ) : (
                "Send Messages"
              )}
            </button>
          </form>

          <div className="mt-8 border-t pt-5">
            <h2 className="font-semibold text-gray-700 mb-2">How it works</h2>

            <ul className="space-y-2 text-sm text-gray-500">
              <li>✅ Enter a school name.</li>
              <li>✅ Fetch all registered students.</li>
              <li>✅ Check attendance records.</li>
              <li>✅ Send personalized WhatsApp messages.</li>
            </ul>
          </div>
        </div>
      </main>
    </>
  );
}
