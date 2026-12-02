'use client';
import Navbar from "@/components/ui/Navbar";
import Link from "next/link";
import { useState } from "react";
//import LoginPage from "./login/Login";
import SignupPage from "./signup/signup";
import LoginPage from "./login/Login";
import { useModal } from "./context/Modalcontext";
const Hero = () => {

  const {activemodal, openModal} = useModal()
  return (
    <section className="grid min-h-screen grid-rows-[auto_1fr]">
      <Navbar/>

      <div className="relative z-10 flex h-full flex-col items-center justify-center px-4 text-center text-white">
        <h2 className="max-w-3xl text-4xl font-bold tracking-tight sm:text-6xl">
          Read it all when your heart breaks beyond words.
        </h2>

        <div className="flex justify-center items-center bg-amber-600 text-lg text-gray-200">
          <p >
            "We read to know we are not alone."</p>
          <p>- C.S. Lewis</p>
        </div>

        <button className="mt-8 rounded-full bg-white px-6 py-3 font-semibold text-black transition hover:bg-gray-200" onClick={() => openModal('signup')}>

          Get Started
        </button>
      </div>

      {/* {activemodal == && <SignupPage/>}
      {openlogin && <LoginPage/>} */}

    </section>
  )
}

export default Hero