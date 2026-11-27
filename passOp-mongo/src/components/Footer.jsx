import React from 'react'

const Footer = () => {
    return (
        <div className='bg-slate-800 flex flex-col justify-center items-center h-18'>
            <div className="logo font-bold text-white text-2xl ">
                <span className="text-green-500">&lt;</span>
                Pass
                <span className="text-green-500">OP/&gt;</span>

            </div>
            <div className='text-white flex justify-center items-center '>
                Created with  <img className="w-8 h-8 mx-2" src="/love.svg" alt="love" />  by Vishal Mourya
            </div>
        </div>
    )
}

export default Footer
