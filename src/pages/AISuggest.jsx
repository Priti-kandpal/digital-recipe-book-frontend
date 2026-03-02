import { useState } from 'react';
import api from '../api/axios';
import { Sparkles, Refrigerator, Utensils, Lightbulb, AlertCircle } from 'lucide-react';

export default function AISuggest() {
    const [items, setItems] = useState('');
    const [result, setResult] = useState(null);
    const [loading, setLoading] = useState(false);

    const getSuggestion = async () => {
        if (!items.trim()) return alert("Please enter some ingredients first!");
        
        setLoading(true);
        try {
            // Splitting and cleaning the array
            const ingredientsArray = items.split(',').map(i => i.trim()).filter(i => i !== "");
            const res = await api.post('/ai/suggest', { ingredients: ingredientsArray });
            
            // res.data contains { success: true, suggestion: "...", tips: "..." }
            setResult(res.data);
        } catch (err) { 
            console.error(err);
            alert("AI is busy cooking, try later!"); 
        } finally { 
            setLoading(false); 
        }
    };

    return (
        <div className="max-w-4xl mx-auto py-16 px-6">
            <div className="text-center mb-12">
                <div className="inline-flex items-center justify-center w-20 h-20 bg-orange-50 rounded-3xl mb-6">
                    <Sparkles className="w-10 h-10 text-orange-500" />
                </div>
                <h1 className="text-5xl font-black text-slate-900 mb-4 tracking-tight">AI Chef <span className="text-orange-500">Assistant</span></h1>
                <p className="text-slate-500 text-lg max-w-lg mx-auto">Tell us what's in your fridge, and our AI will dream up a masterpiece for you.</p>
            </div>

            <div className="bg-white p-2 rounded-[2.5rem] shadow-2xl shadow-slate-200 border border-slate-50 flex flex-col md:flex-row gap-2 mb-12">
                <div className="flex-1 flex items-center px-6 py-4 bg-slate-50 rounded-[2rem]">
                    <Refrigerator className="text-slate-400 mr-4" size={24} />
                    <input 
                        value={items} 
                        onChange={e => setItems(e.target.value)} 
                        placeholder="tomato, cheese, eggs, spinach..." 
                        className="w-full bg-transparent border-none outline-none text-slate-700 font-medium placeholder:text-slate-300 text-lg" 
                    />
                </div>
                <button 
                    onClick={getSuggestion} 
                    disabled={loading} 
                    className="bg-slate-900 text-white px-10 py-5 rounded-[2rem] font-black text-lg hover:bg-orange-500 transition-all active:scale-95 disabled:opacity-50 flex items-center justify-center gap-2"
                >
                    {loading ? (
                        <>
                            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                            Thinking...
                        </>
                    ) : (
                        'Generate Recipe'
                    )}
                </button>
            </div>

            {result && result.success && (
                <div className="space-y-6 animate-in fade-in slide-in-from-bottom-8 duration-700">
                    <div className="bg-white p-10 rounded-[3rem] shadow-xl border border-orange-100 relative overflow-hidden">
                        {/* Decorative Background Icon */}
                        <Utensils className="absolute -right-8 -bottom-8 text-orange-50/50 w-48 h-48 -rotate-12" />
                        
                        <div className="relative">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="p-2 bg-orange-500 rounded-lg text-white">
                                    <Utensils size={20} />
                                </div>
                                <h2 className="text-3xl font-black text-slate-900">Recommended Dish</h2>
                            </div>
                            
                            <p className="text-xl text-slate-700 leading-relaxed font-medium mb-8">
                                {result.suggestion}
                            </p>

                            <div className="flex items-start gap-4 bg-slate-50 p-6 rounded-2xl border border-slate-100">
                                <Lightbulb className="text-orange-500 shrink-0 mt-1" size={24} />
                                <div>
                                    <h4 className="font-bold text-slate-900 mb-1">Chef's Tip</h4>
                                    <p className="text-slate-500">{result.tips}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
            
            {!result && !loading && (
                <div className="text-center py-10 opacity-30 grayscale">
                   <p className="text-sm font-bold tracking-widest uppercase">Waiting for ingredients...</p>
                </div>
            )}
        </div>
    );
}