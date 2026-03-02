import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';
import { Plus, Trash2, Camera, Clock, Utensils, Save, X } from 'lucide-react';

export default function AddRecipe() {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [recipe, setRecipe] = useState({
        title: '',
        description: '',
        instructions: '',
        image_url: '',
        ingredients: [{ name: '', amount: '' }]
    });

    const addIngredient = () => {
        setRecipe({ ...recipe, ingredients: [...recipe.ingredients, { name: '', amount: '' }] });
    };

    const removeIngredient = (index) => {
        const newIngredients = recipe.ingredients.filter((_, i) => i !== index);
        setRecipe({ ...recipe, ingredients: newIngredients });
    };

    const updateIngredient = (index, field, value) => {
        const newIngredients = [...recipe.ingredients];
        newIngredients[index][field] = value;
        setRecipe({ ...recipe, ingredients: newIngredients });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            await api.post('/recipes', recipe);
            navigate('/');
        } catch (err) {
            alert(err.response?.data?.error || "Failed to save the recipe. Check your connection.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-5xl mx-auto py-12 px-6">
            {/* Header Section */}
            <div className="flex items-center justify-between mb-12">
                <div>
                    <h1 className="text-5xl font-black text-slate-900 tracking-tight">Create <span className="text-orange-500">Masterpiece.</span></h1>
                    <p className="text-slate-400 mt-2 font-medium">Capture your culinary secrets for eternity.</p>
                </div>
                <button onClick={() => navigate('/')} className="p-4 bg-slate-50 text-slate-400 hover:text-slate-900 rounded-full transition-all">
                    <X size={24} />
                </button>
            </div>

            <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                
                {/* Left Column: Image & Basic Info */}
                <div className="lg:col-span-1 space-y-8">
                    <div className="group relative aspect-square bg-slate-100 rounded-[3rem] overflow-hidden border-4 border-dashed border-slate-200 hover:border-orange-200 transition-all flex flex-col items-center justify-center text-center p-6">
                        {recipe.image_url ? (
                            <img src={recipe.image_url} alt="Preview" className="absolute inset-0 w-full h-full object-cover" />
                        ) : (
                            <>
                                <Camera className="text-slate-300 mb-4 group-hover:text-orange-400 transition-colors" size={48} />
                                <p className="text-slate-400 text-sm font-bold">Paste Image URL Below</p>
                            </>
                        )}
                    </div>
                    
                    <div className="space-y-4">
                        <label className="block text-sm font-black text-slate-400 uppercase tracking-widest">Image Source</label>
                        <input 
                            type="text" 
                            placeholder="https://images.unsplash.com/..." 
                            className="w-full p-5 bg-slate-50 border-none rounded-2xl outline-none focus:ring-2 focus:ring-orange-500 transition-all text-sm"
                            value={recipe.image_url}
                            onChange={e => setRecipe({...recipe, image_url: e.target.value})}
                        />
                    </div>
                </div>

                {/* Right Column: Recipe Details */}
                <div className="lg:col-span-2 space-y-10">
                    <div className="space-y-6">
                        <input 
                            type="text" 
                            required
                            placeholder="Recipe Title" 
                            className="text-4xl font-black w-full border-none outline-none placeholder:text-slate-200 focus:text-orange-500 transition-colors"
                            value={recipe.title}
                            onChange={e => setRecipe({...recipe, title: e.target.value})}
                        />
                        <textarea 
                            placeholder="A brief story or description of this dish..." 
                            className="w-full border-none outline-none text-xl text-slate-500 italic leading-relaxed h-20 resize-none"
                            value={recipe.description}
                            onChange={e => setRecipe({...recipe, description: e.target.value})}
                        />
                    </div>

                    <hr className="border-slate-100" />

                    {/* Ingredients Section */}
                    <div>
                        <div className="flex items-center justify-between mb-6">
                            <h3 className="text-xl font-black text-slate-900 flex items-center gap-2">
                                <Utensils size={20} className="text-orange-500" /> Ingredients
                            </h3>
                            <button 
                                type="button" 
                                onClick={addIngredient}
                                className="flex items-center gap-2 text-sm font-bold text-orange-600 bg-orange-50 px-4 py-2 rounded-xl hover:bg-orange-100 transition-all"
                            >
                                <Plus size={16} /> Add Ingredient
                            </button>
                        </div>
                        
                        <div className="space-y-3">
                            {recipe.ingredients.map((ing, index) => (
                                <div key={index} className="flex gap-3 animate-in fade-in slide-in-from-left-4">
                                    <input 
                                        placeholder="Name (e.g. Flour)" 
                                        className="flex-1 p-4 bg-slate-50 rounded-2xl outline-none focus:bg-white focus:ring-2 focus:ring-orange-200"
                                        value={ing.name}
                                        onChange={e => updateIngredient(index, 'name', e.target.value)}
                                    />
                                    <input 
                                        placeholder="Amount (e.g. 2 cups)" 
                                        className="w-1/3 p-4 bg-slate-50 rounded-2xl outline-none focus:bg-white focus:ring-2 focus:ring-orange-200"
                                        value={ing.amount}
                                        onChange={e => updateIngredient(index, 'amount', e.target.value)}
                                    />
                                    <button 
                                        type="button" 
                                        onClick={() => removeIngredient(index)}
                                        className="p-4 text-slate-300 hover:text-red-500 transition-colors"
                                    >
                                        <Trash2 size={20} />
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Instructions */}
                    <div className="space-y-4">
                        <h3 className="text-xl font-black text-slate-900 flex items-center gap-2">
                            <Clock size={20} className="text-orange-500" /> Preparation Steps
                        </h3>
                        <textarea 
                            required
                            placeholder="Step 1: Preheat the oven... Step 2: Mix the ingredients..." 
                            className="w-full p-8 bg-slate-50 rounded-[2.5rem] border-none outline-none focus:bg-white focus:ring-4 focus:ring-orange-50 transition-all min-h-[200px] text-lg leading-relaxed shadow-inner"
                            value={recipe.instructions}
                            onChange={e => setRecipe({...recipe, instructions: e.target.value})}
                        />
                    </div>

                    {/* Action Button */}
                    <div className="pt-10">
                        <button 
                            disabled={loading}
                            className="w-full bg-slate-900 text-white py-6 rounded-3xl font-black text-xl shadow-2xl hover:bg-orange-600 transition-all active:scale-95 flex items-center justify-center gap-3 disabled:opacity-50"
                        >
                            {loading ? "Saving to your cookbook..." : <><Save size={24} /> Save Recipe</>}
                        </button>
                    </div>
                </div>
            </form>
        </div>
    );
}