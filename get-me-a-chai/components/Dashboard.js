"use client"

import React, { useState } from "react"
import { useLocalProfile } from "@/components/SessionWrapper"
import { saveGuestProfile } from "@/lib/local-storage"
import { ToastContainer, toast } from "react-toastify"

const Dashboard = () => {
    const { profile, setProfile } = useLocalProfile()
    const [form, setForm] = useState({})
    const [saving, setSaving] = useState(false)
    const [notice, setNotice] = useState(null)
    const values = { ...(profile || {}), ...form }

    const handleChange = (event) => {
        setForm({ ...form, [event.target.name]: event.target.value })
    }

    const handleSubmit = (event) => {
        event.preventDefault()
        setSaving(true)

        try {
            const savedProfile = saveGuestProfile(values)
            setProfile(savedProfile)
            setForm({})
            setNotice({ type: "success", message: "Profile saved." })
            toast.success("Profile saved successfully!")
        } catch (error) {
            setNotice({ type: "error", message: error.message || "Could not save your profile." })
        } finally {
            setSaving(false)
        }
    }

    const inputClassName = "block w-full p-2 text-gray-900 border border-gray-300 rounded-lg bg-gray-50 text-xs focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"

    return (
        <>
            <ToastContainer position="top-right" autoClose={5000} theme="dark" />
            <div className="container mx-auto px-6 py-5">
                <h1 className="my-5 text-center text-3xl font-bold">Welcome to your Dashboard</h1>

                <form className="mx-auto max-w-2xl" onSubmit={handleSubmit}>
                    {notice && (
                        <p role={notice.type === "error" ? "alert" : "status"} className={`mb-3 rounded-lg p-3 text-sm ${notice.type === "error" ? "bg-red-900 text-red-100" : "bg-green-900 text-green-100"}`}>
                            {notice.message}
                        </p>
                    )}
                    {!profile && <p role="status" className="mb-3 text-center text-sm text-gray-300">Loading your profile...</p>}

                    <div className="my-2">
                        <label htmlFor="name" className="mb-2 block text-sm font-medium text-white">Name</label>
                        <input disabled={!profile} value={values.name || ""} onChange={handleChange} type="text" name="name" id="name" maxLength={60} required className={inputClassName} />
                    </div>

                    <div className="my-2">
                        <label htmlFor="email" className="mb-2 block text-sm font-medium text-white">Email</label>
                        <input disabled value="Not connected" readOnly type="text" name="email" id="email" className={inputClassName} />
                    </div>

                    <div className="my-2">
                        <label htmlFor="username" className="mb-2 block text-sm font-medium text-white">Username</label>
                        <input disabled={!profile} value={values.username || ""} onChange={handleChange} type="text" name="username" id="username" minLength={3} maxLength={30} required className={inputClassName} />
                    </div>

                    <div className="my-2">
                        <label htmlFor="profilepic" className="mb-2 block text-sm font-medium text-white">Profile Picture</label>
                        <input disabled={!profile} value={values.profilepic || ""} onChange={handleChange} type="url" name="profilepic" id="profilepic" className={inputClassName} />
                    </div>

                    <div className="my-2">
                        <label htmlFor="coverpic" className="mb-2 block text-sm font-medium text-white">Cover Picture</label>
                        <input disabled={!profile} value={values.coverpic || ""} onChange={handleChange} type="url" name="coverpic" id="coverpic" className={inputClassName} />
                    </div>

                    <div className="my-2">
                        <label htmlFor="razorpayid" className="mb-2 block text-sm font-medium text-white">Razorpay Id</label>
                        <input disabled value="" placeholder="Not connected" type="text" name="razorpayid" id="razorpayid" className={inputClassName} />
                    </div>

                    <div className="my-2">
                        <label htmlFor="razorpaysecret" className="mb-2 block text-sm font-medium text-white">Razorpay Secret</label>
                        <input disabled value="" placeholder="Never saved in this browser" type="password" name="razorpaysecret" id="razorpaysecret" autoComplete="new-password" className={inputClassName} />
                    </div>

                    <div className="my-6">
                        <button disabled={!profile || saving} type="submit" className="block w-full rounded-lg bg-blue-500 p-2 text-sm font-medium text-white hover:bg-blue-600 disabled:cursor-not-allowed disabled:opacity-60">
                            {saving ? "Saving..." : "Save"}
                        </button>
                    </div>
                </form>
            </div>
        </>
    )
}

export default Dashboard
