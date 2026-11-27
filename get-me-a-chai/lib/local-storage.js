const PROFILE_STORAGE_KEY = "get-me-a-chai:profile";
const PAYMENTS_STORAGE_PREFIX = "get-me-a-chai:payments:";
let profileState = { profile: null, error: "" };
const listeners = new Set();
const paymentSnapshots = new Map();
const paymentErrors = new Map();
const paymentListeners = new Set();
const EMPTY_PAYMENTS = [];
const NO_PAYMENT_ERROR = "";

function notify() {
    listeners.forEach((listener) => listener());
}

export function subscribeToLocalProfile(listener) {
    listeners.add(listener);
    return () => listeners.delete(listener);
}

export function getLocalProfileState() {
    return profileState;
}

export function initializeLocalProfile() {
    try {
        profileState = { profile: getOrCreateGuestProfile(), error: "" };
    } catch (error) {
        console.error("Could not load the local profile.", error);
        profileState = {
            profile: null,
            error: error.message || "Could not load your local profile.",
        };
    }
    notify();
}

export function setLocalProfile(profile) {
    profileState = { profile, error: "" };
    notify();
}

function getPaymentsStorageKey(username) {
    return `${PAYMENTS_STORAGE_PREFIX}${username}`;
}

export function subscribeToPayments(listener) {
    paymentListeners.add(listener);
    return () => paymentListeners.delete(listener);
}

export function getPaymentsSnapshot(username) {
    return paymentSnapshots.get(username) || EMPTY_PAYMENTS;
}

export function getPaymentsError(username) {
    return paymentErrors.get(username) || NO_PAYMENT_ERROR;
}

export function setPaymentsError(username, message) {
    paymentErrors.set(username, message);
    paymentListeners.forEach((listener) => listener());
}

export function initializePayments(username) {
    if (typeof window === "undefined") return;
    const savedPayments = window.localStorage.getItem(getPaymentsStorageKey(username));
    const payments = savedPayments ? JSON.parse(savedPayments) : [];
    if (!Array.isArray(payments)) {
        throw new Error("Saved supporter list is invalid. Clear this site's browser storage and reload.");
    }
    paymentSnapshots.set(username, payments);
    paymentErrors.delete(username);
    paymentListeners.forEach((listener) => listener());
}

export function addLocalPayment(username, payment) {
    if (typeof window === "undefined") {
        throw new Error("Payments can only be saved in the browser.");
    }

    const savedPayment = {
        id: typeof crypto !== "undefined" && crypto.randomUUID
            ? crypto.randomUUID()
            : `${Date.now()}-${Math.random().toString(36).slice(2)}`,
        name: String(payment.name).trim(),
        message: String(payment.message).trim(),
        amount: Number(payment.amount),
        createdAt: new Date().toISOString(),
        done: true,
    };
    const payments = [savedPayment, ...getPaymentsSnapshot(username)]
        .sort((a, b) => b.amount - a.amount || Date.parse(b.createdAt) - Date.parse(a.createdAt))
        .slice(0, 100);

    window.localStorage.setItem(getPaymentsStorageKey(username), JSON.stringify(payments));
    paymentSnapshots.set(username, payments);
    paymentListeners.forEach((listener) => listener());
}

function createGuestProfile() {
    const id = typeof crypto !== "undefined" && crypto.randomUUID
        ? crypto.randomUUID().slice(0, 8)
        : Math.random().toString(36).slice(2, 10);

    return {
        name: "Chai Guest",
        username: `chai-guest-${id}`,
        profilepic: "",
        coverpic: "",
    };
}

export function getOrCreateGuestProfile() {
    if (typeof window === "undefined") return null;

    const savedProfile = window.localStorage.getItem(PROFILE_STORAGE_KEY)
        || window.localStorage.getItem("get-me-a-chai:demo-profile");
    if (savedProfile) {
        const profile = JSON.parse(savedProfile);
        if (profile && typeof profile.username === "string" && profile.username) {
            window.localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(profile));
            window.localStorage.removeItem("get-me-a-chai:demo-profile");
            return profile;
        }
        throw new Error("Saved local profile is invalid. Clear this site's browser storage and reload.");
    }

    const profile = createGuestProfile();
    window.localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(profile));
    return profile;
}

export function saveGuestProfile(profile) {
    if (typeof window === "undefined") {
        throw new Error("Profiles can only be saved in the browser.");
    }

    const name = String(profile.name ?? "").trim();
    const username = String(profile.username ?? "").trim().toLowerCase();
    if (!name) throw new Error("Name is required.");
    if (!/^[a-z0-9-]{3,30}$/.test(username)) {
        throw new Error("Username must be 3–30 characters and use only letters, numbers, or hyphens.");
    }

    const updatedProfile = {
        name,
        username,
        profilepic: String(profile.profilepic ?? "").trim(),
        coverpic: String(profile.coverpic ?? "").trim(),
    };

    const previousProfile = getOrCreateGuestProfile();
    if (previousProfile.username !== updatedProfile.username) {
        const oldPaymentsKey = getPaymentsStorageKey(previousProfile.username);
        const oldPayments = JSON.parse(window.localStorage.getItem(oldPaymentsKey) || "[]");
        const newPaymentsKey = getPaymentsStorageKey(updatedProfile.username);
        const existingPayments = JSON.parse(window.localStorage.getItem(newPaymentsKey) || "[]");
        const mergedPayments = [...existingPayments, ...oldPayments]
            .filter((payment, index, list) => list.findIndex((item) => item.id === payment.id) === index)
            .sort((a, b) => b.amount - a.amount || Date.parse(b.createdAt) - Date.parse(a.createdAt))
            .slice(0, 100);
        if (mergedPayments.length) {
            window.localStorage.setItem(newPaymentsKey, JSON.stringify(mergedPayments));
        }
        window.localStorage.removeItem(oldPaymentsKey);
        paymentSnapshots.set(updatedProfile.username, mergedPayments);
        paymentSnapshots.delete(previousProfile.username);
        paymentListeners.forEach((listener) => listener());
    }

    window.localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(updatedProfile));
    return updatedProfile;
}
