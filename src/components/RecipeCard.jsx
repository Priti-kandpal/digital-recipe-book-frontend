import { Clock, ChevronRight, User } from 'lucide-react';

export default function RecipeCard({ recipe }) {
    return (
        <div className="group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-slate-100">
            <div className="h-48 bg-orange-100 flex items-center justify-center group-hover:bg-orange-200 transition-colors">
                <img src={recipe.image_url || 'https://via.placeholder.com/400'} alt={recipe.title} className="object-cover w-full h-full opacity-80" />
            </div>
            <div className="p-6">
                <div className="flex justify-between items-center mb-3">
                    <span className="flex items-center gap-1 text-slate-500 text-sm"><Clock size={16}/> {recipe.prep_time}m</span>
                    <span className="bg-primary/10 text-primary text-xs font-bold px-2 py-1 rounded-md uppercase tracking-wider">Main Course</span>
                </div>
                <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">{recipe.title}</h3>
                <p className="text-slate-600 text-sm line-clamp-2 mb-4">{recipe.description}</p>
                <button className="w-full flex items-center justify-center gap-2 bg-slate-900 text-white py-3 rounded-2xl font-bold hover:bg-primary transition-all">
                    View Recipe <ChevronRight size={18}/>
                </button>
            </div>
        </div>
    );
}