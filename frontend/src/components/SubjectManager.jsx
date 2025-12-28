import { useState, useEffect } from 'react';
import api from '../api';

function SubjectManager() {
    const [subjects, setSubjects] = useState([]);
    const [newSubject, setNewSubject] = useState({ name: '', color: '#3b82f6', difficulty: 1 });

    useEffect(() => {
        fetchSubjects();
    }, []);

    const fetchSubjects = async () => {
        const res = await api.get('/subjects/');
        setSubjects(res.data);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        await api.post('/subjects/', newSubject);
        setNewSubject({ name: '', color: '#3b82f6', difficulty: 1 });
        fetchSubjects();
    };

    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Form */}
            <div className="md:col-span-1">
                <div className="card-glass sticky top-8">
                    <h2 className="text-xl font-bold mb-4">Add Subject</h2>
                    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                        <div>
                            <label className="block text-sm font-medium text-slate-500 mb-1">Name</label>
                            <input
                                type="text"
                                value={newSubject.name}
                                onChange={(e) => setNewSubject({ ...newSubject, name: e.target.value })}
                                placeholder="e.g. Physics"
                                required
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-slate-500 mb-1">Color Tag</label>
                            <div className="flex items-center gap-2">
                                <input
                                    type="color"
                                    value={newSubject.color}
                                    onChange={(e) => setNewSubject({ ...newSubject, color: e.target.value })}
                                    className="h-10 w-10 p-0 border-0 rounded-lg overflow-hidden cursor-pointer"
                                />
                                <span className="text-sm text-slate-400">{newSubject.color}</span>
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-slate-500 mb-1">Difficulty (1-5)</label>
                            <input
                                type="range"
                                min="1" max="5"
                                value={newSubject.difficulty}
                                onChange={(e) => setNewSubject({ ...newSubject, difficulty: parseInt(e.target.value) })}
                                className="w-full accent-indigo-600"
                            />
                            <div className="flex justify-between text-xs text-slate-400 mt-1">
                                <span>Easy</span>
                                <span>Hard</span>
                            </div>
                        </div>

                        <button type="submit" className="btn-primary mt-2">
                            Create Subject
                        </button>
                    </form>
                </div>
            </div>

            {/* Grid */}
            <div className="md:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {subjects.map(subject => (
                    <div key={subject.id} className="card-glass flex items-center justify-between group hover:border-indigo-200">
                        <div className="flex items-center gap-4">
                            <div
                                className="w-12 h-12 rounded-2xl flex items-center justify-center text-white font-bold text-lg shadow-md"
                                style={{ backgroundColor: subject.color }}
                            >
                                {subject.name.substring(0, 2).toUpperCase()}
                            </div>
                            <div>
                                <h3 className="text-lg font-bold text-slate-800">{subject.name}</h3>
                                <div className="flex items-center gap-1 mt-1">
                                    {[...Array(5)].map((_, i) => (
                                        <div key={i} className={`w-1.5 h-1.5 rounded-full ${i < subject.difficulty ? 'bg-slate-800' : 'bg-slate-200'}`}></div>
                                    ))}
                                </div>
                            </div>
                        </div>
                        <button className="text-slate-300 hover:text-red-500 transition-colors">
                            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                        </button>
                    </div>
                ))}
                {subjects.length === 0 && (
                    <div className="col-span-full py-12 text-center text-slate-400 bg-white/50 rounded-xl border border-dashed border-slate-300">
                        No subjects yet. Add one to get started!
                    </div>
                )}
            </div>
        </div>
    );
}

export default SubjectManager;
