// Mock database
let registeredUsers = [
    { phone: "0712345678", password: "agent123", role: "agent", name: "John Doe", approved: true, farmerType: null },
    { phone: "0722334455", password: "admin456", role: "admin", name: "Grace Muthoni", approved: true },
    { phone: "0733221100", password: "super123", role: "supervisor", name: "Peter Kipruto", approved: true }
];

let pendingRegistrations = [];

export const authService = {
    findUserByPhone(phone) {
        return registeredUsers.find(u => u.phone === phone);
    },

    isPending(phone) {
        return pendingRegistrations.some(p => p.phone === phone);
    },

    login(phone, password, role) {
        const user = this.findUserByPhone(phone);
        if (!user) return { success: false, message: "Not registered. Please register first." };
        if (user.password !== password) return { success: false, message: "Incorrect password" };
        if (user.role !== role) return { success: false, message: `Role mismatch. You are registered as ${user.role}.` };
        if (!user.approved) return { success: false, message: "Account pending admin approval. Contact KALRO." };
        
        // Store session
        sessionStorage.setItem('kalro_active_agent', JSON.stringify({ phone, role, name: user.name, loginTime: new Date() }));
        return { success: true, message: `Welcome ${user.name} (${role}). Session active.`, user };
    },

    register(userData) {
        const { phone, fullName, password, role } = userData;
        
        if (this.findUserByPhone(phone)) {
            return { success: false, message: "Phone already registered. Please login." };
        }
        if (this.isPending(phone)) {
            return { success: false, message: "Registration already pending approval." };
        }

        const newPending = {
            ...userData,
            approved: false,
            requestedAt: new Date()
        };
        pendingRegistrations.push(newPending);
        return { success: true, message: `Registration request submitted for ${fullName} (${role}). Awaiting admin approval.` };
    },

    forgotPassword(phone, email) {
        const user = this.findUserByPhone(phone);
        if (!user && !this.isPending(phone)) {
            return { success: false, message: "Phone number not found. Register first." };
        }
        if (user) {
            return { success: true, message: `Password reset link sent to ${phone} (demo). In real system via SMS.` };
        } else {
            return { success: false, message: "Pending registration: complete registration first." };
        }
    },

    getActiveSession() {
        const session = sessionStorage.getItem('kalro_active_agent');
        return session ? JSON.parse(session) : null;
    },

    logout() {
        sessionStorage.removeItem('kalro_active_agent');
    }
};