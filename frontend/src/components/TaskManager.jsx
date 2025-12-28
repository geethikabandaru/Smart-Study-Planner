import { useState, useEffect } from 'react';
import api from '../api';
import { format } from 'date-fns';

function TaskManager() {
    const [tasks, setTasks] = useState([]);
    const [subjects, setSubjects] = useState([]);
    const [newTask, setNewTask] = useState({
        title: '',
        subject_id: '',
        task_type: 'exam',
        due_date: ''
    });

    // Edit Mode State
    const [editingTask, setEditingTask] = useState(null);

    useEffect(() => {
        fetchTasks();
        fetchSubjects();
    }, []);

    const fetchTasks = async () => {
        const res = await api.get('/tasks/');
        setTasks(res.data);
    };

    const fetchSubjects = async () => {
        const res = await api.get('/subjects/');
        setSubjects(res.data);
        if (res.data.length > 0) {
            setNewTask(prev => ({ ...prev, subject_id: res.data[0].id }));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!newTask.subject_id && subjects.length > 0) {
            newTask.subject_id = subjects[0].id; // Fallback
        }
        await api.post('/tasks/', newTask);
        setNewTask({ ...newTask, title: '', due_date: '' });
        fetchTasks();
    };

    const handleUpdate = async (e) => {
        e.preventDefault();
        if (!editingTask) return;

        await api.put(`/tasks/${editingTask.id}`, {
            title: editingTask.title,
            task_type: editingTask.task_type,
            due_date: editingTask.due_date,
            subject_id: editingTask.subject_id
        });

        setEditingTask(null);
        fetchTasks();
    };

    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            {/* Create Form */}
            <div className="card-glass h-fit sticky top-8 md:col-span-1">
                <h3 className="text-xl font-bold mb-4">New Assignment / Exam</h3>
                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                    <div>
                        <label className="block text-sm font-medium text-slate-500 mb-1">Title</label>
                        <input
                            type="text"
                            value={newTask.title}
                            onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
                            placeholder="e.g. Midterm Exam"
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-500 mb-1">Subject</label>
                        <select
                            value={newTask.subject_id}
                            onChange={(e) => setNewTask({ ...newTask, subject_id: parseInt(e.target.value) })}
                        >
                            {subjects.map(s => (
                                <option key={s.id} value={s.id}>{s.name}</option>
                            ))}
                        </select>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-500 mb-1">Type</label>
                        <select
                            value={newTask.task_type}
                            onChange={(e) => setNewTask({ ...newTask, task_type: e.target.value })}
                        >
                            <option value="exam">Studying for Exam</option>
                            <option value="assignment">Assignment</option>
                            <option value="project">Project Work</option>
                        </select>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-500 mb-1">Due Date</label>
                        <input
                            type="datetime-local"
                            value={newTask.due_date}
                            onChange={(e) => setNewTask({ ...newTask, due_date: e.target.value })}
                            required
                        />
                    </div>

                    <button type="submit" className="btn-primary mt-2 flex items-center justify-center gap-2">
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" /></svg>
                        Add Task
                    </button>
                </form>
            </div>

            {/* Task List */}
            <div className="md:col-span-2 space-y-4">
                {tasks.map(task => {
                    const subject = subjects.find(s => s.id === task.subject_id);
                    return (
                        <div key={task.id} className="card-glass flex items-center gap-4 hover:bg-slate-50 transition-colors group">
                            {/* Status Checkbox */}
                            <div
                                className="w-6 h-6 rounded-full border-2 border-slate-300 cursor-pointer hover:border-indigo-500 flex items-center justify-center"
                                onClick={() => api.put(`/tasks/${task.id}`, { is_completed: !task.is_completed }).then(fetchTasks)}
                            >
                                {task.is_completed && <div className="w-3 h-3 bg-indigo-500 rounded-full"></div>}
                            </div>

                            <div className="flex-1">
                                <div className="flex items-center gap-2 mb-1">
                                    <span
                                        className="text-xs font-bold px-2 py-0.5 rounded uppercase tracking-wider"
                                        style={{ backgroundColor: `${subject?.color}20`, color: subject?.color }}
                                    >
                                        {subject?.name}
                                    </span>
                                    <span className="text-xs text-slate-400 capitalize">{task.task_type}</span>
                                </div>
                                <h3 className={`text-lg font-semibold text-slate-800 ${task.is_completed ? 'line-through opacity-50' : ''}`}>
                                    {task.title}
                                </h3>
                            </div>

                            <div className="text-right flex items-center gap-3">
                                {task.due_date && (
                                    <div className="text-sm font-medium text-indigo-600 bg-indigo-50 px-3 py-1 rounded-lg">
                                        {format(new Date(task.due_date), 'MMM d')}
                                    </div>
                                )}

                                {/* Edit Button */}
                                <button
                                    onClick={() => setEditingTask(task)}
                                    className="p-2 text-slate-400 hover:text-indigo-600 opacity-0 group-hover:opacity-100 transition-all"
                                    title="Edit Task"
                                >
                                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>
                                </button>
                            </div>
                        </div>
                    )
                })}
            </div>

            {/* Edit Modal Overlay */}
            {editingTask && (
                <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center backdrop-blur-sm">
                    <div className="bg-white rounded-2xl p-6 w-full max-w-md m-4 shadow-2xl animate-fade-in">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-2xl font-bold">Edit Task</h3>
                            <button onClick={() => setEditingTask(null)} className="text-slate-400 hover:text-slate-600">
                                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                            </button>
                        </div>

                        <form onSubmit={handleUpdate} className="flex flex-col gap-4">
                            <div>
                                <label className="block text-sm font-medium text-slate-500 mb-1">Title</label>
                                <input
                                    type="text"
                                    value={editingTask.title}
                                    onChange={(e) => setEditingTask({ ...editingTask, title: e.target.value })}
                                    required
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-slate-500 mb-1">Subject</label>
                                    <select
                                        value={editingTask.subject_id}
                                        onChange={(e) => setEditingTask({ ...editingTask, subject_id: parseInt(e.target.value) })}
                                    >
                                        {subjects.map(s => (
                                            <option key={s.id} value={s.id}>{s.name}</option>
                                        ))}
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-500 mb-1">Type</label>
                                    <select
                                        value={editingTask.task_type}
                                        onChange={(e) => setEditingTask({ ...editingTask, task_type: e.target.value })}
                                    >
                                        <option value="exam">Exam</option>
                                        <option value="assignment">Assignment</option>
                                        <option value="project">Project</option>
                                    </select>
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-slate-500 mb-1">Due Date</label>
                                <input
                                    type="datetime-local"
                                    value={editingTask.due_date ? editingTask.due_date.substring(0, 16) : ''}
                                    onChange={(e) => setEditingTask({ ...editingTask, due_date: e.target.value })}
                                    required
                                />
                            </div>

                            <div className="flex justify-end gap-3 mt-4">
                                <button type="button" onClick={() => setEditingTask(null)} className="px-4 py-2 rounded-xl text-slate-600 hover:bg-slate-100">Cancel</button>
                                <button type="submit" className="btn-primary">Save Changes</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}

export default TaskManager;
