"use client";
// import Image from "next/image";
import Chatbox from "./components/Chatbox";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex h-screen flex-col items-center justify-center">
        <Chatbox/>
      </main>
    </div>
  );
}
