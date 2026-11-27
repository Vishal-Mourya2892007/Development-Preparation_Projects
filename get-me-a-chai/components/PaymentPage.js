"use client";

import Image from "next/image";
import { useEffect, useState, useSyncExternalStore } from "react";
import {
    addLocalPayment,
    getPaymentsError,
    getPaymentsSnapshot,
    initializePayments,
    setPaymentsError,
    subscribeToPayments,
} from "@/lib/local-storage";
import { MAX_PAYMENT_AMOUNT_INR } from "@/lib/payment-config";
import { useLocalProfile } from "@/components/SessionWrapper";

const EMPTY_PAYMENTS = [];

export default function PaymentPage({ username }) {
    const { profile } = useLocalProfile();
    const [paymentform, setPaymentform] = useState({ name: "", message: "", amount: "" });
    const [checkout, setCheckout] = useState(null);
    const [notice, setNotice] = useState(null);
    const storageError = useSyncExternalStore(
        subscribeToPayments,
        () => getPaymentsError(username),
        () => ""
    );
    const creator = profile?.username === username
        ? profile
        : { name: username, username, profilepic: "", coverpic: "" };
    const payments = useSyncExternalStore(
        subscribeToPayments,
        () => getPaymentsSnapshot(username),
        () => EMPTY_PAYMENTS
    ) || EMPTY_PAYMENTS;

    useEffect(() => {
        try {
            initializePayments(username);
        } catch (error) {
            console.error("Could not load saved supporter list.", error);
            setPaymentsError(username, error.message || "Could not load the saved supporter list.");
        }
    }, [username]);

    const handleChange = (event) => {
        setPaymentform((form) => ({ ...form, [event.target.name]: event.target.value }));
    };

    const pay = (amount) => {
        const normalizedAmount = Number(amount);
        if (paymentform.name.trim().length < 3) {
            setNotice({ type: "error", message: "Please enter a name with at least 3 characters." });
            return;
        }
        if (paymentform.message.trim().length < 2) {
            setNotice({ type: "error", message: "Please enter a message with at least 2 characters." });
            return;
        }
        if (!Number.isSafeInteger(normalizedAmount) || normalizedAmount < 1 || normalizedAmount > MAX_PAYMENT_AMOUNT_INR) {
            setNotice({ type: "error", message: `Enter a whole amount between ₹1 and ₹${MAX_PAYMENT_AMOUNT_INR.toLocaleString("en-IN")}.` });
            return;
        }

        setNotice(null);
        setCheckout({ amount: normalizedAmount, name: paymentform.name.trim(), message: paymentform.message.trim() });
    };

    const confirmPayment = () => {
        try {
            addLocalPayment(username, checkout);
            setPaymentform({ name: "", message: "", amount: "" });
            setCheckout(null);
            setNotice({ type: "success", message: "Payment simulation complete. No money was charged." });
        } catch (error) {
            console.error("Could not save the test payment.", error);
            setNotice({ type: "error", message: error.message || "Could not save the payment." });
        }
    };

    const validNameAndMessage = paymentform.name.trim().length >= 3 && paymentform.message.trim().length >= 2;
    const customAmount = Number(paymentform.amount);
    const validCustomAmount = paymentform.amount.trim() !== ""
        && Number.isSafeInteger(customAmount)
        && customAmount >= 1
        && customAmount <= MAX_PAYMENT_AMOUNT_INR;

    return (
        <main className="pb-20 text-white">
            <div className="cover relative h-40 w-full bg-slate-800 sm:h-56 md:h-[280px]">
                {creator.coverpic && <img className="h-full w-full object-cover" src={creator.coverpic} alt={`${username}'s cover`} />}
                <div className="absolute -bottom-11 left-1/2 z-10 size-24 -translate-x-1/2 overflow-hidden rounded-full border-2 border-white bg-slate-700 shadow-lg">
                    <div className="relative size-full">
                        <Image className="object-cover object-center" src={creator.profilepic || "/avatar.gif"} alt={creator.profilepic ? `${username}'s profile` : "Default profile avatar"} fill sizes="96px" unoptimized />
                    </div>
                </div>
            </div>
            <div className="info my-12 flex flex-col items-center justify-center gap-2 px-4 text-center text-white sm:my-16 sm:px-6">
                <div className="max-w-full break-words text-lg font-bold">@{username}</div>
                <div className="text-slate-400">Lets help {creator.name} to get a chai!</div>
                <div className="text-sm text-slate-400 sm:text-base">
                    {payments.length} payments · ₹{payments.reduce((sum, payment) => sum + payment.amount, 0)} raised
                </div>
                <div className="payment mt-6 flex w-full max-w-6xl flex-col gap-4 text-left md:mt-8 md:flex-row">
                    <div className="supporters w-full min-w-0 rounded-lg bg-slate-900 p-5 text-white sm:p-8 md:w-1/2">
                        <h2 className="text-xl font-bold sm:text-2xl">Top 10 Supporters</h2>
                        <ul className="mt-4 space-y-3 text-base sm:text-lg">
                            {payments.length === 0 && <li>No payment yet</li>}
                            {payments.slice(0, 10).map((payment) => (
                                <li key={payment.id} className="flex min-w-0 items-start gap-3">
                                    <Image className="mt-1 shrink-0" width={33} height={33} src="/avatar.gif" alt="user avatar" />
                                    <span className="min-w-0 break-words">
                                        {payment.name} donated <span className="font-bold">₹{payment.amount}</span>
                                        {" "}with a message &quot;{payment.message}&quot;
                                    </span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="makePayment w-full min-w-0 rounded-lg bg-slate-900 p-5 text-white sm:p-8 md:w-1/2">
                        <h2 className="my-2 text-xl font-bold sm:my-3 sm:text-2xl">Make a Payment</h2>
                        <p className="mb-3 rounded-lg border border-amber-500/30 bg-amber-950/40 p-3 text-sm text-amber-100">
                            Test checkout only — no real payment or charge is made.
                        </p>
                        {notice && (
                            <p role={notice.type === "error" ? "alert" : "status"} className={`mb-3 rounded-lg p-3 text-sm ${notice.type === "error" ? "bg-red-900 text-red-100" : "bg-green-900 text-green-100"}`}>
                                {notice.message}
                            </p>
                        )}
                        {storageError && <p role="alert" className="mb-3 rounded-lg bg-red-900 p-3 text-sm">{storageError}</p>}
                        <div className="flex flex-col gap-2">
                            <input name="name" value={paymentform.name} onChange={handleChange} placeholder="Enter Name" type="text" minLength={3} className="w-full min-w-0 rounded-lg bg-slate-800 p-3" />
                            <input name="message" value={paymentform.message} onChange={handleChange} placeholder="Enter Message" type="text" minLength={2} className="w-full min-w-0 rounded-lg bg-slate-800 p-3" />
                            <input name="amount" value={paymentform.amount} onChange={handleChange} placeholder="Enter Amount" type="number" min="1" max={MAX_PAYMENT_AMOUNT_INR} step="1" className="w-full min-w-0 rounded-lg bg-slate-800 p-3" />
                        </div>
                        <button onClick={() => pay(paymentform.amount)} type="button" disabled={!validNameAndMessage || !validCustomAmount} className="mt-2 w-full rounded-lg bg-gradient-to-br from-purple-600 to-blue-500 px-4 py-3 text-center text-sm font-medium leading-5 text-white disabled:cursor-not-allowed disabled:opacity-50">
                            Pay
                        </button>
                        <div className="mt-4 grid grid-cols-3 gap-2 sm:mt-5">
                            {[10, 20, 30].map((amount) => (
                                <button key={amount} type="button" disabled={!validNameAndMessage} onClick={() => pay(amount)} className="rounded-lg bg-slate-800 p-3 text-sm disabled:cursor-not-allowed disabled:opacity-50 sm:text-base">
                                    Pay ₹{amount}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {checkout && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4" role="dialog" aria-modal="true" aria-labelledby="checkout-title">
                    <div className="w-full max-w-md rounded-xl bg-white p-6 text-slate-900 shadow-2xl">
                        <h2 id="checkout-title" className="text-xl font-bold">Razorpay-style Checkout</h2>
                        <p className="mt-2 text-sm text-slate-600">Test payment · No real payment details are requested.</p>
                        <div className="my-5 rounded-lg bg-slate-100 p-4">
                            <p>Support for <strong>@{username}</strong></p>
                            <p className="mt-2 text-2xl font-bold">₹{checkout.amount}</p>
                            <p className="mt-2 text-sm text-slate-600">From {checkout.name}: “{checkout.message}”</p>
                        </div>
                        <div className="flex gap-3">
                            <button type="button" onClick={() => setCheckout(null)} className="w-1/2 rounded-lg border border-slate-300 px-4 py-3">
                                Cancel
                            </button>
                            <button type="button" onClick={confirmPayment} className="w-1/2 rounded-lg bg-blue-700 px-4 py-3 font-semibold text-white hover:bg-blue-800">
                                Confirm test payment
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </main>
    );
}
