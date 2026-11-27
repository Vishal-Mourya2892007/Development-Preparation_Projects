import React from 'react'
import { useRef, useState, useEffect } from 'react'
import { ToastContainer, toast } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import { v4 as uuidv4 } from 'uuid';

const Manager = () => {

    const ref = useRef()
    const passwordRef = useRef()
    const [form, setform] = useState({ site: "", username: "", password: "" })
    const [passwordArray, setpasswordArray] = useState([])

    const getPasswords = async () => {
        let req = await fetch("http://localhost:3000/")
        let passwords = await req.json()
        console.log(passwords)
        setpasswordArray(passwords)

    }

    useEffect(() => {
        getPasswords()


    }, [])

    const copyText = (text) => {
        toast('Copied to clickboard', {
            position: "top-right",
            autoClose: 5000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "dark",
        })
        navigator.clipboard.writeText(text)
    }

    const showPassword = () => {
        passwordRef.current.type = "text"
        if (ref.current.src.includes("/eye_off.svg")) {
            ref.current.src = "/eye.svg"
            passwordRef.current.type = "password"
        } else {
            ref.current.src = "/eye_off.svg"
            passwordRef.current.type = "text"
        }

    }
    const savePassword = async () => {
        if (
            form.site.length > 3 &&
            form.username.length > 3 &&
            form.password.length > 3
        ) {
            if (form.id) {
                await fetch("http://localhost:3000/", {
                    method: "DELETE",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ id: form.id })
                })
            }

            const newPassword = { ...form, id: form.id || uuidv4() }

            setpasswordArray([...passwordArray, newPassword])

            await fetch("http://localhost:3000/", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(newPassword)
            })
            setform({ site: "", username: "", password: "" })
            toast('Password saved', {
                position: "top-right",
                autoClose: 5000,
                hideProgressBar: false,
                closeOnClick: true,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                theme: "dark",
            })
        } else {
            toast('Error: Password not saved!', { theme: "dark" })
        }
    }

    const deletePassword = async (id) => {
        let c = confirm("Do you really want to ddelete this password?")
        if (c) {
            setpasswordArray(passwordArray.filter(item => item.id !== id))
            let res = await fetch("http://localhost:3000/", {
                method: "DELETE", headers: { "content-Type": "application/json" },
                body: JSON.stringify({ id })
            })
            toast('Password Deleted', {
                position: "top-right",
                autoClose: 5000,
                hideProgressBar: false,
                closeOnClick: true,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                theme: "dark",
            })
        }
    }
    const editPassword = (id) => {
        setform({ ...passwordArray.filter(i => i.id === id)[0], id: id })
        setpasswordArray(passwordArray.filter(item => item.id !== id))
    }

    const handleChange = (e) => {
        setform({ ...form, [e.target.name]: e.target.value })
    }

    return (
        <>
            <ToastContainer position='top-right' autoClose={5000}
                hideProgressBar={false} newestOnTop={false} closeOnClick rtl={false}
                pauseOnFocusLoss draggable pauseOnHover theme='light' transition="Bounce" />

            <ToastContainer />
            <div className="absolute inset-0 -z-10 h-full w-full bg-green-50 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px]"><div className="absolute left-0 right-0 top-0 -z-10 m-auto h-[310px] w-[310px] rounded-full bg-green-400 opacity-20 blur-[100px]"></div></div>
            <div className="p-3md:mycontainer min-h-[88.2vh]" >

                <h1 className='text-4xl text font-bold text-center'>
                    <span className="text-green-500">&lt;</span>
                    Pass
                    <span className="text-green-500">OP/&gt;</span></h1>
                <p className='text-green-500 text-center text-lg'>Your own Password Manager</p>


                <div className="text-black flex flex-col p-4 gap-8 items-center">
                    <input value={form.site} onChange={handleChange} placeholder='Enter website URL' className='rounded-full border border-green-500 w-full p-4 py-1' type='text' name="site" id="site" />


                    <div className='flex flex-col md:flex-row  w-full justify-between items-center gap-8'>

                        <input value={form.username} onChange={handleChange} placeholder='Enter Username' className='rounded-full border border-green-500 w-full p-4 py-1' type='text' name="username" id="username" />

                        <div className="relative">

                            <input ref={passwordRef} type="password" value={form.password} onChange={handleChange} placeholder='Enter Password' className='rounded-full border border-green-500 w-full p-4 py-1' name="password" id="password" />

                            <span className='absolute right-4 top-1/2 -translate-y-1/2 cursor-pointer'>
                                <img ref={ref} onClick={showPassword}
                                    src="/eye.svg"
                                    alt="eye"
                                    className="w-5 h-5 cursor-pointer"
                                />
                            </span>
                        </div>
                    </div>

                    <button onClick={savePassword} className="flex items-center justify-center gap-2 rounded-full border border-green-900 bg-green-500 w-fit hover:bg-green-400 px-8 py-2">
                        <lord-icon
                            src="https://cdn.lordicon.com/jgnvfzqg.json"
                            trigger="hover"
                            style={{ width: "24px", height: "24px" }}
                        />
                        Save
                    </button>
                </div>
                <div className="passwords">
                    <h2 className='font-bold text-2xl py-4'>Your Password</h2>
                    {passwordArray.length === 0 && <div> No passwords to show</div>}
                    {passwordArray.length != 0 && <table class="table-auto w-full rounded-md overflow-hidden mb-10">
                        <thead className='bg-green-700 text-white'>
                            <tr>
                                <th className='py-2'>Site</th>
                                <th className='py-2'>Username</th>
                                <th className='py-2'>Password</th>
                                <th className='py-2'>Action</th>
                            </tr>
                        </thead>
                        <tbody className='bg-green-100'>
                            {passwordArray.map((item, index) => {
                                return <tr key={index}>
                                    <td className=' py-2 border border-white text-center'>
                                        <div className='lordiconcopy flex justify-center items-center'>
                                            <a href={item.site} target='_blank' ><span>{item.site}</span></a>
                                            <div className='size-7 cursor-pointer ' onClick={() => { copyText(item.site) }}>
                                                <img
                                                    className=""
                                                    src="/copy.gif"
                                                    alt="Copy"
                                                    width="22"
                                                    height="22"
                                                />
                                            </div>
                                        </div>
                                    </td>
                                    <td className=' py-2  border border-white  text-center'>
                                        <div className='lordiconcopy flex justify-center items-center'>
                                            <span>{item.username}</span>
                                            <div className='size-7 cursor-pointer ' onClick={() => { copyText(item.username) }}>
                                                <img
                                                    className=""
                                                    src="/copy.gif"
                                                    alt="Copy"
                                                    width="22"
                                                    height="22"
                                                />
                                            </div>
                                        </div>
                                    </td>
                                    <td className=' py-2  border border-white  text-center'>
                                        <div className='flex justify-center items-center'>
                                            <span>{"*".repeat(item.password.length)}</span>
                                            <div className='lordiconcopy size-7 cursor-pointer ' onClick={() => { copyText(item.password) }}>
                                                <img
                                                    className=""
                                                    src="/copy.gif"
                                                    alt="Copy"
                                                    width="22"
                                                    height="22"
                                                />
                                            </div>
                                        </div>
                                    </td>

                                    <td className='flex py-2  border border-white  text-center'>
                                        <span className='cursor-pointer mx-2' onClick={() => { editPassword(item.id) }}>
                                            <img src="/edit.gif" alt="edit" height="22" width="22" />
                                        </span>
                                        <span className='cursor-pointer mx-2' onClick={() => { deletePassword(item.id) }}>
                                            <img src="/trash.gif" alt="edit" height="22" width="22" />
                                        </span>
                                    </td>
                                </tr>
                            })}


                        </tbody>
                    </table>}
                </div>
            </div>
        </>
    )
}

export default Manager
