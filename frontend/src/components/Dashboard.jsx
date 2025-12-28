import { useState, useEffect } from 'react';
import api from '../api';
import { format } from 'date-fns';

function Dashboard() {
    const [stats, setStats] = useState({ subjects: 0, hours: 0, completed: 0, total: 0 });
    const [schedule, setSchedule] = useState([]);

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const schedRes = await api.get('/schedule/smart');
            const subjRes = await api.get('/subjects/');

            // Mocking some stats for visual flair (in real app, calculate from DB)
            setStats({
                subjects: subjRes.data.length,
                hours: 0, // Placeholder
                completed: 0,
                total: schedRes.data.length
            });
            setSchedule(schedRes.data);
        } catch (err) {
            console.error("Error loading dashboard", err);
        }
    };

    return (
        <div className="animate-fade-in">
            {/* Stat Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="stat-card blue">
                    <div className="stat-icon">
                        <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 19.125 5.754 19.5 7.5 19.5S10.832 19.125 12 18.25m0-12.003c1.168-.777 2.754-1.253 4.5-1.253S19.832 5.477 21 6.253v13C19.832 19.125 18.246 19.5 16.5 19.5S13.168 19.125 12 18.25" /></svg>
                    </div>
                    <div className="stat-value">{stats.subjects}</div>
                    <div className="stat-label">Total Subjects</div>
                    <div className="text-sm opacity-70 mt-4">Active subjects in curriculum</div>
                </div>

                <div className="stat-card purple">
                    <div className="stat-icon">
                        <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                    </div>
                    <div className="stat-value">{stats.hours}h</div>
                    <div className="stat-label">Study Time</div>
                    <div className="text-sm opacity-70 mt-4">Total hours studied this week</div>
                </div>

                <div className="stat-card green">
                    <div className="stat-icon">
                        <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                    </div>
                    <div className="stat-value">{stats.completed}/{stats.total}</div>
                    <div className="stat-label">Tasks Done</div>
                    <div className="text-sm opacity-70 mt-4">Completion rate: {stats.total > 0 ? Math.round((stats.completed / stats.total) * 100) : 0}%</div>
                </div>
            </div>

            {/* Priority Section */}
            <div className="card-glass">
                <h3 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
                    <span className="w-2 h-8 bg-indigo-500 rounded-full"></span>
                    Priority Subjects
                </h3>

                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="text-slate-400 border-b border-slate-100">
                                <th className="py-3 font-medium">Task</th>
                                <th className="py-3 font-medium">Subject</th>
                                <th className="py-3 font-medium">Urgency</th>
                                <th className="py-3 font-medium">Due Date</th>
                                <th className="py-3 font-medium">Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {schedule.slice(0, 5).map(item => (
                                <tr key={item.task_id} className="border-b border-slate-50 hover:bg-slate-50 transition-colors">
                                    <td className="py-4 font-semibold text-slate-700">{item.title}</td>
                                    <td className="py-4">
                                        <span className="px-3 py-1 rounded-full text-sm font-medium"
                                            style={{ backgroundColor: `${item.subject_color}20`, color: item.subject_color }}>
                                            {item.subject_name}
                                        </span>
                                    </td>
                                    <td className="py-4">
                                        <div className="w-24 h-2 bg-slate-100 rounded-full overflow-hidden">
                                            <div className="h-full bg-indigo-500" style={{ width: `${item.priority_score}%` }}></div>
                                        </div>
                                    </td>
                                    <td className="py-4 text-slate-500">{format(new Date(item.due_date), 'MMM d')}</td>
                                    <td className="py-4">
                                        <button className="text-indigo-600 font-medium hover:text-indigo-700">Start</button>
                                    </td>
                                </tr>
                            ))}
                            {schedule.length === 0 && (
                                <tr>
                                    <td colSpan="5" className="py-8 text-center text-slate-400">All caught up! 🎉</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}

export default Dashboard;
