"use client"
import React from 'react'
import Upload from "./Upload"
import Link from 'next/link'

const Sidepanal = () => {
  return (
    <section className="main font-sans m-auto h-fill font-bold my-10 w-[80vw] rounded-2xl bg-purple-500/10 text-purple-900 ">
      <div className="upload  flex flex-col justify-center items-center gap-4">
        <h1 className='font-bold mt-10 text-2xl'>Enhance Your Resume with AI & Discover Better Job Matches</h1>
        <p>Upload your resume to receive personalized improvement tips, smart job recommendations, and download your upgraded resume as a PDF</p>
        <form action="">
          <Upload />
        </form>
        <Link href="/Createresume" className="underline font-light mb-7">Generate Resume</Link>
        <Link href="/about" className="underline font-light mb-7">About Us</Link>

      </div>
    </section>
  )
}

export default Sidepanal;
