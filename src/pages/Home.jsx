import { useEffect, useState } from 'react';
import api from '../api/axios';
import { Utensils, Plus, Clock, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Home() {
    const [recipes, setRecipes] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchRecipes = async () => {
            try {
                const res = await api.get('/recipes');
                setRecipes(res.data);
            } catch (err) {
                console.error("Failed to load recipes", err);
            } finally {
                setLoading(false);
            }
        };
        fetchRecipes();
    }, []);

    return (
        <div className="max-w-7xl mx-auto px-6 py-10">
            {/* Header / Hero Section */}
            <div className="flex flex-col md:flex-row md:items-center justify-between mb-12 gap-6">
                <div>
                    <h1 className="text-5xl font-black text-slate-900 mb-3 tracking-tight">
                        My <span className="text-orange-500">Kitchen</span>
                    </h1>
                    <p className="text-slate-500 text-lg">You have {recipes.length} signature recipes saved.</p>
                </div>
                <Link to="/add-recipe" className="flex items-center gap-2 bg-slate-900 text-white px-8 py-4 rounded-2xl font-bold hover:bg-orange-500 transition-all shadow-lg hover:shadow-orange-200">
                    <Plus size={20} /> Add New Recipe
                </Link>
            </div>

            {loading ? (
                <div className="flex justify-center py-20">
                    <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-orange-500"></div>
                </div>
            ) : recipes.length === 0 ? (
                <div className="bg-slate-50 border-2 border-dashed border-slate-200 rounded-[3rem] p-20 text-center">
                    <Utensils className="mx-auto text-slate-300 mb-6" size={64} />
                    <h3 className="text-2xl font-bold text-slate-800 mb-2">Your cookbook is empty</h3>
                    <p className="text-slate-500 mb-8 text-lg">Start your culinary journey by adding your first masterpiece.</p>
                    <Link to="/add-recipe" className="text-orange-500 font-bold hover:underline flex items-center justify-center gap-1">
                        Create first recipe <ChevronRight size={18} />
                    </Link>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {recipes.map(recipe => (
                        <div key={recipe.id} className="group bg-white rounded-[2.5rem] overflow-hidden border border-slate-100 shadow-sm hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
                            <div className="h-64 bg-slate-200 relative overflow-hidden">
                                <img 
                                    src={recipe.image_url || 'https://images.unsplash.com/photo-1495521821757-a1efb6729352?auto=format&fit=crop&q=80&w=800'} 
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                    alt={recipe.title}
                                />
                                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md px-4 py-2 rounded-full flex items-center gap-2 text-sm font-bold text-slate-700">
                                    <Clock size={14} className="text-orange-500" /> 30 min
                                </div>
                            </div>
                            <div className="p-8">
                                <h3 className="text-2xl font-bold text-slate-900 mb-3 group-hover:text-orange-500 transition-colors">{recipe.title}</h3>
                                <p className="text-slate-500 line-clamp-2 mb-6 leading-relaxed">{recipe.description || 'A delicious homemade meal prepared with love.'}</p>
                                <div className="flex items-center justify-between pt-6 border-t border-slate-50">
                                    <span className="text-xs font-black uppercase tracking-widest text-slate-400">Main Course</span>
                                    <Link to={`/recipe/${recipe.id}`} className="p-3 bg-slate-50 rounded-xl text-slate-400 hover:text-orange-500 hover:bg-orange-50 transition-all">
                                        <ChevronRight size={20} />
                                    </Link>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}