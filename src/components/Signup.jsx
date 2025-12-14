import { Link } from 'react-router-dom';
import { useState } from 'react';

const SignUp = () => {
    const [userName, setUserName] = useState('');
    const [userEmail, setUserEmail] = useState('');
    const [userPass, setUserPass] = useState('');
    const [userConfirmPass, setUserConfirmPass] = useState('');


    return (
       <div className="flex justify-center items-center min-h-screen bg-[#e7e7e7] px-4">
        <div className="bg-white border border-gray-200 rounded-3xl shadow-xl w-full max-w-md p-5 md:p-10">
            
            <h1 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-2 tracking-wider md:tracking-tight">Create Account</h1>

            <p className="text-center text-[#006cd1] text-sm mb-8">Sign up to get started</p>

            {/* Input Fields */}
            <div className="space-y-5">
                <input
                    type="text"
                    placeholder="Name"
                    value={userName}
                    onChange={(e) => setUserName(e.target.value)}
                    className="w-full border border-gray-300 rounded-xl p-3.5 text-gray-800 shadow-sm  outline-none transition-all"
                />
                <input
                    type="email"
                    placeholder="Email"
                    value={userEmail}
                    onChange={(e) => setUserEmail(e.target.value)}
                    className="w-full border border-gray-300 rounded-xl p-3.5 text-gray-800 shadow-sm  outline-none transition-all"
                />
                <input
                    type="password"
                    placeholder="Password"
                    value={userPass}
                    onChange={(e) => setUserPass(e.target.value)}
                    className="w-full border border-gray-300 rounded-xl p-3.5 text-gray-800 shadow-sm outline-none transition-all"
                />
                <input
                    type="password"
                    placeholder="Confirm Password"
                    value={userConfirmPass}
                    onChange={(e) => setUserConfirmPass(e.target.value)}
                    className="w-full border border-gray-300 rounded-xl p-3.5 text-gray-800 shadow-sm outline-none transition-all"
                />
            </div>
            {/* Sign Up Button */}
            <button className="w-full mt-8 py-3 bg-[#006cd1] text-white font-semibold rounded-xl shadow-lg hover:bg-[#0078d4c7] hover:shadow-xl transition-all duration-300" > Create Account </button>

            {/* Login Link */}
            <p className="text-center mt-5 text-gray-600 text-sm">Already have an account?{" "}
                <Link
                    to="/"
                    className="text-[#006cd1] font-semibold hover:underline transition"
                >
                    Login
                </Link>
            </p>
        </div>
    </div>

    );
};

export default SignUp;