import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext'; // Import the hook
import { LogIn, Mail, Lock } from 'lucide-react';

export default function Login() {
    const [form, setForm] = useState({ email: '', password: '' });
    const [loading, setLoading] = useState(false);
    const { login } = useAuth(); // Get login function from context
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const res = await api.post('/auth/login', form);
            
            // This updates the global state and saves the token
            login(res.data.token); 
            
            navigate('/');
        } catch (err) { 
            alert(err.response?.data?.message || "Login failed! Please check your credentials."); 
        } finally {
            setLoading(false);
        }
    };
 
    return (
        <div className="min-h-[85vh] flex items-center justify-center px-4">
            <div className="bg-white p-8 sm:p-12 rounded-[2.5rem] shadow-2xl w-full max-w-md border border-slate-50 relative overflow-hidden">
                {/* Decorative background element */}
                <div className="absolute top-0 right-0 -mt-4 -mr-4 w-24 h-24 bg-orange-50 rounded-full blur-3xl"></div>
                
                <div className="relative">
                    <h2 className="text-4xl font-black text-slate-900 mb-2">Welcome Back</h2>
                    <p className="text-slate-500 mb-10 text-lg">Login to your kitchen dashboard.</p>
                    
                    <form onSubmit={handleLogin} className="space-y-6">
                        <div className="relative">
                            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                            <input 
                                type="email" 
                                placeholder="Email Address" 
                                required
                                className="w-full pl-12 pr-4 py-4 bg-slate-50 rounded-2xl outline-none border border-transparent focus:border-primary focus:bg-white focus:ring-4 focus:ring-orange-50 transition-all" 
                                onChange={e => setForm({...form, email: e.target.value})} 
                            />
                        </div>
                        
                        <div className="relative">
                            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                            <input 
                                type="password" 
                                placeholder="Password" 
                                required
                                className="w-full pl-12 pr-4 py-4 bg-slate-50 rounded-2xl outline-none border border-transparent focus:border-primary focus:bg-white focus:ring-4 focus:ring-orange-50 transition-all" 
                                onChange={e => setForm({...form, password: e.target.value})} 
                            />
                        </div>

                        <button 
                            disabled={loading}
                            className="w-full bg-slate-900 text-white py-5 rounded-2xl font-bold text-lg shadow-xl hover:bg-primary transition-all active:scale-95 flex items-center justify-center gap-2 disabled:opacity-50"
                        >
                            {loading ? "Authenticating..." : <><LogIn size={20} /> Sign In</>}
                        </button>
                    </form>
                    
                    <div className="mt-8 text-center pt-6 border-t border-slate-50">
                        <p className="text-slate-600">
                            Don't have an account? <Link to="/register" className="text-primary font-bold hover:underline">Join now</Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}