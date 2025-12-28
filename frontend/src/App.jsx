import { BrowserRouter as Router, Routes, Route, NavLink } from 'react-router-dom';
import Dashboard from './components/Dashboard';
import SubjectManager from './components/SubjectManager';
import TaskManager from './components/TaskManager';
import Copilot from './components/Copilot';

function App() {
    return (
        <Router>
            <div className="min-h-screen p-4 md:p-8 max-w-7xl mx-auto">
                {/* Header Section */}
                <div className="header-card mb-8">
                    <h1 className="text-4xl md:text-5xl font-bold mb-2">Study Planner</h1>
                    <p className="text-indigo-100 text-lg opacity-90">Track your subjects, exams, and study progress with style</p>
                </div>

                {/* Navigation Tabs */}
                <div className="mb-8 overflow-x-auto pb-2">
                    <nav className="nav-tabs">
                        <NavLink to="/" end className={({ isActive }) => `nav-tab ${isActive ? 'active' : ''}`}>
                            Overview
                        </NavLink>
                        <NavLink to="/subjects" className={({ isActive }) => `nav-tab ${isActive ? 'active' : ''}`}>
                            Subjects
                        </NavLink>
                        <NavLink to="/tasks" className={({ isActive }) => `nav-tab ${isActive ? 'active' : ''}`}>
                            Exams & Deadlines
                        </NavLink>
                    </nav>
                </div>

                {/* Main Content */}
                <Routes>
                    <Route path="/" element={<Dashboard />} />
                    <Route path="/subjects" element={<SubjectManager />} />
                    <Route path="/tasks" element={<TaskManager />} />
                </Routes>

                {/* Copilot Chat */}
                <Copilot />
            </div>
        </Router>
    );
}

export default App;
