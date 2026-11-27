import Link from 'next/link'
import React from 'react'

const Navbar = () => {
    return (
        <nav className='h-15 bg-purple-700 flex items-center p-3 justify-between text-white'>
            <div className="logo font-bold text-2xl">
                <Link href="/"><li>BitLinks</li></Link>
            </div>
            <ul className='flex items-center justify-center gap-4'>
                <Link href="/"><li>Home</li></Link>
                <Link href="/about"><li>About</li></Link>
                <Link href="/generate"><li>Shorten</li></Link>
                <Link href="/contact"><li>Contact us</li></Link>
                <li className="flex gap-2">
                    <Link href="/generate"><button className='bg-purple-500 rounded-lg shodow-lg p-3 py-1 font-bold' >Try Now</button></Link>
                    <Link href="/github"><button className='bg-purple-500 rounded-lg shodow-lg p-3 py-1 font-bold'>GitHub</button ></Link>
                </li>
            </ul>
        </nav>
    )
}

export default Navbar
