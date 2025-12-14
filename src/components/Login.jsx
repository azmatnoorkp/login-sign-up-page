import { Link } from 'react-router-dom';
import { useState } from 'react';

export const Login = () => {
    const [userEmail, setUserEmail] = useState('');
    const [userPass, setUserPass] = useState('');

    return (
        <div className="flex justify-center items-center min-h-screen bg-[#e7e7e7] px-4">
            <div className="bg-white border border-gray-200 rounded-3xl shadow-xl w-full max-w-md p-5 md:p-10">
                <h1 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-2 tracking-wider md:tracking-tight">Welcome Back</h1>

                <p className="text-center text-[#006cd1] text-sm mb-8">Login to your account to continue</p>

                {/* Input Fields */}
                <div className="space-y-5">
                    <input
                        type="email"
                        placeholder="Email"
                        value={userEmail}
                        onChange={(e) => setUserEmail(e.target.value)}
                        className="w-full border border-gray-300 rounded-xl p-3.5 text-gray-800 shadow-sm outline-none transition-all"
                    />

                    <input
                        type="password"
                        placeholder="Password"
                        value={userPass}
                        onChange={(e) => setUserPass(e.target.value)}
                        className="w-full border border-gray-300 rounded-xl p-3.5 text-gray-800 shadow-sm outline-none transition-all"
                    />
                </div>

                {/* Login Button */}
                <button className="w-full mt-8 py-3 bg-[#006cd1] text-white font-semibold rounded-xl shadow-lg hover:bg-[#0078d4c7] hover:shadow-xl transition-all duration-300">Login</button>

                {/* SignUp Link */}
                <p className="text-center mt-5 text-gray-600 text-sm"> Don’t have an account?{" "}
                    <Link
                        to="/SignUp"
                        className="text-[#006cd1] font-semibold hover:underline transition"
                    >
                        Sign Up
                    </Link>
                </p>
            </div>
        </div>

    );
};

export default Login;