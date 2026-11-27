"use client"
import React from 'react'
import Link from 'next/link'
import { useLocalProfile } from "@/components/SessionWrapper"

const Navbar = () => {
  const { profile } = useLocalProfile()

  return (
    <nav className="bg-blue-950 text-white flex justify-between items-center px-4 md:h-16 flex-col md:flex-row">
      <div >
        <Link className="logo font-bold text-lg flex  justify-center items-center" href={"/"}>
          <img className='invertImg' src="/tea.gif" width={50} alt="" />
          <span className='text-xl md:text-base my-3 md:my-0'>Get Me a Chai</span>
        </Link>

      </div>

      <div className="flex items-center gap-3 py-2 md:py-0">
        <span className="text-sm text-blue-100">
          {profile ? `Hi, ${profile.name}` : "Loading..."}
        </span>
        <Link href="/dashboard" className="rounded-lg bg-blue-700 px-4 py-2 text-sm hover:bg-blue-600">
          Dashboard
        </Link>
        <Link href={profile ? `/${profile.username}` : "/login"} className="rounded-lg bg-purple-700 px-4 py-2 text-sm hover:bg-purple-600">
          My Page
        </Link>
      </div>
    </nav>
  )
}

export default Navbar
