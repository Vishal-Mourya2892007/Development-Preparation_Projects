import React from 'react'

const Navbar = () => {
    return (
        <nav className="bg-slate-800 text-white">
            <div className="mycontainer flex justify-between items-center px-4 py-5 h-14">
                <div className="logo font-bold text-white text-2xl">
                    <span className="text-green-500">&lt;</span>
                    Pass
                    <span className="text-green-500">OP/&gt;</span>

                </div>
                {/* <ul>
                    <li className="flex gap-4">
                        <a className="hover:font-bold" href="#">Home</a>
                        <a className="hover:font-bold" href="#">About</a>
                        <a className="hover:font-bold" href="#">Contact</a>
                    </li>
                </ul> */}
                <button className='flex items-center px-2 justify-center  gap-2 text-white bg-green-500 my-5 rounded-md '>
                    <img
                        src="/github_img.svg"
                        alt="GitHub"
                        className="invert w-7 h-8"
                    />
                    <span className="font-bold">GitHub</span>
                </button>
            </div>
        </nav>
    )
}

export default Navbar
