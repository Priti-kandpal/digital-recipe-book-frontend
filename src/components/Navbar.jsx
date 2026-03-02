import { Link, useNavigate } from 'react-router-dom';
import { Utensils, LogOut, PlusCircle, Sparkles, User } from 'lucide-react';
import { useAuth } from '../context/AuthContext'; // Import the hook

export default function Navbar() {
    const { user, logout } = useAuth(); // Get global auth state
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <nav className="bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b border-slate-100">
            <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
                {/* Logo */}
                <Link to="/" className="flex items-center gap-2 text-primary font-bold text-2xl tracking-tight">
                    <Utensils className="w-8 h-8" /> 
                    <span className="hidden sm:block">FlavorFlow</span>
                </Link>

                {/* Navigation Links */}
                <div className="flex gap-4 sm:gap-8 items-center font-medium">
                    {user ? (
                        <>
                            <Link to="/ai-suggest" className="text-slate-600 hover:text-primary flex items-center gap-1 transition-colors">
                                <Sparkles size={18} className="text-amber-500" /> 
                                <span className="hidden md:block">AI Suggest</span>
                            </Link>
                            <Link to="/add-recipe" className="text-slate-600 hover:text-primary flex items-center gap-1 transition-colors">
                                <PlusCircle size={18} /> 
                                <span className="hidden md:block">Add Recipe</span>
                            </Link>
                            <div className="h-6 w-[1px] bg-slate-200 mx-1 hidden sm:block"></div>
                            <button 
                                onClick={handleLogout} 
                                className="text-slate-600 hover:text-red-500 flex items-center gap-1 cursor-pointer transition-colors"
                            >
                                <LogOut size={18} /> 
                                <span className="hidden sm:block">Logout</span>
                            </button>
                        </>
                    ) : (
                        <Link 
                            to="/login" 
                            className="bg-primary text-white px-6 py-2 rounded-full hover:bg-orange-600 hover:shadow-lg transition-all active:scale-95"
                        >
                            Login
                        </Link>
                    )}
                </div>
            </div>
        </nav>
    );
}