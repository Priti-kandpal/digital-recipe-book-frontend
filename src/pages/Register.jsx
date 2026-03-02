import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../api/axios';

export default function Register() {
    const [form, setForm] = useState({ email: '', password: '', full_name: '' });
    const navigate = useNavigate();

    const handleRegister = async (e) => {
        e.preventDefault();
        try {
            await api.post('/auth/register', form);
            alert("Registration Success!");
            navigate('/login');
        } catch (err) { alert("Error: " + err.response.data.error); }
    };

    return (
        <div className="min-h-[80vh] flex items-center justify-center">
            <div className="bg-white p-10 rounded-[2.5rem] shadow-2xl w-full max-w-md border border-slate-100">
                <h2 className="text-3xl font-black mb-2">Join FlavorFlow</h2>
                <p className="text-slate-500 mb-8">Start sharing your secret recipes today.</p>
                <form onSubmit={handleRegister} className="space-y-5">
                    <input type="text" placeholder="Full Name" className="w-full p-4 bg-slate-50 rounded-2xl outline-none focus:ring-2 focus:ring-primary" onChange={e => setForm({...form, full_name: e.target.value})} />
                    <input type="email" placeholder="Email" className="w-full p-4 bg-slate-50 rounded-2xl outline-none focus:ring-2 focus:ring-primary" onChange={e => setForm({...form, email: e.target.value})} />
                    <input type="password" placeholder="Password" className="w-full p-4 bg-slate-50 rounded-2xl outline-none focus:ring-2 focus:ring-primary" onChange={e => setForm({...form, password: e.target.value})} />
                    <button className="w-full bg-slate-900 text-white py-4 rounded-2xl font-bold shadow-lg hover:bg-primary transition">Create Account</button>
                </form>
                <p className="mt-6 text-center text-slate-600">Already have an account? <Link to="/login" className="text-primary font-bold">Login</Link></p>
            </div>
        </div>
    );
}