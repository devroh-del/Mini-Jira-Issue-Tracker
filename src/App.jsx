import React, { useState, useEffect } from 'react';
import FilterToolbar from './components/FilterToolbar';
import KanbanBoard from './components/KanbanBoard';
import TaskModal from './components/TaskModal';

export default function App() {
  // 1. Core Master State
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem('jira-assignment-tasks');
    return saved ? JSON.parse(saved) : [];
  });

  const [history, setHistory] = useState(null);

  // 2. Control Layout Visibility Flags
  const [showModal, setShowModal] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  
  // 3. Form Input Hooks
  const [title, setTitle] = useState('');
  const [assignee, setAssignee] = useState('');
  const [priority, setPriority] = useState('Medium');
  const [status, setStatus] = useState('todo');

  // 4. Filtering Scopes
  const [filterPriority, setFilterPriority] = useState('All');
  const [filterAssignee, setFilterAssignee] = useState('');

  useEffect(() => {
    localStorage.setItem('jira-assignment-tasks', JSON.stringify(tasks));
  }, [tasks]);

  const saveToHistory = () => {
    setHistory(JSON.parse(JSON.stringify(tasks)));
  };

  const handleUndo = () => {
    if (history) {
      setTasks(history);
      setHistory(null);
    }
  };

  const openCreateModal = () => {
    setEditingTask(null);
    setTitle('');
    setAssignee('');
    setPriority('Medium');
    setStatus('todo');
    setShowModal(true);
  };

  const openEditModal = (task) => {
    setEditingTask(task);
    setTitle(task.title);
    setAssignee(task.assignee);
    setPriority(task.priority);
    setStatus(task.status);
    setShowModal(true);
  };

  const handleSaveTask = (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    saveToHistory();

    if (editingTask) {
      setTasks(tasks.map(t => t.id === editingTask.id ? { ...t, title, assignee, priority, status } : t));
    } else {
      const newTask = {
        id: Date.now(),
        title,
        assignee: assignee.trim() || 'Unassigned',
        priority,
        status: 'backlog',
      };
      setTasks([...tasks, newTask]);
    }
    setShowModal(false);
  };

  const handleDeleteTask = (id) => {
    saveToHistory();
    setTasks(tasks.filter(t => t.id !== id));
  };

  const moveTaskPosition = (currentIndex, direction, columnId) => {
    saveToHistory();
    const columnTasks = tasks.filter(t => t.status === columnId);
    const targetTask = columnTasks[currentIndex];
    if (!targetTask) return;

    const globalIndex = tasks.findIndex(t => t.id === targetTask.id);

    if (direction === 'UP' && currentIndex > 0) {
      const prevTargetTask = columnTasks[currentIndex - 1];
      const globalPrevIndex = tasks.findIndex(t => t.id === prevTargetTask.id);
      const updatedTasks = [...tasks];
      updatedTasks[globalIndex] = prevTargetTask;
      updatedTasks[globalPrevIndex] = targetTask;
      setTasks(updatedTasks);
    } else if (direction === 'DOWN' && currentIndex < columnTasks.length - 1) {
      const nextTargetTask = columnTasks[currentIndex + 1];
      const globalNextIndex = tasks.findIndex(t => t.id === nextTargetTask.id);
      const updatedTasks = [...tasks];
      updatedTasks[globalIndex] = nextTargetTask;
      updatedTasks[globalNextIndex] = targetTask;
      setTasks(updatedTasks);
    }
  };

  const handleChangeStatus = (id, newStatus) => {
    saveToHistory();
    setTasks(tasks.map(t => t.id === id ? { ...t, status: newStatus } : t));
  };

  const filteredTasks = tasks.filter(task => {
    const matchesPriority = filterPriority === 'All' || task.priority === filterPriority;
    const matchesAssignee = filterAssignee.trim() === '' || 
      task.assignee.toLowerCase().includes(filterAssignee.toLowerCase());
    return matchesPriority && matchesAssignee;
  });

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 p-6 font-sans">
      <header className="max-w-7xl mx-auto mb-8 border-b border-slate-800 pb-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold bg-linear-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">
            Dashboard
          </h1>
          <p className="text-xs text-slate-400 mt-1">Mini Jira Issue Tracking Application</p>
        </div>
        
        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={handleUndo}
            disabled={!history}
            className={`px-3 py-1.5 rounded text-xs font-medium transition-all ${
              history ? 'bg-amber-600 hover:bg-amber-500 text-white' : 'bg-slate-800 text-slate-600 cursor-not-allowed'
            }`}
          >
            ↶ Undo Last Action
          </button>
          <button
            onClick={openCreateModal}
            className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-1.5 rounded text-xs font-semibold shadow-lg shadow-blue-600/10 transition-colors"
          >
            + Create Task
          </button>
        </div>
      </header>

      {/* Structured Components Layout */}
      <FilterToolbar 
        filterPriority={filterPriority} 
        setFilterPriority={setFilterPriority}
        filterAssignee={filterAssignee} 
        setFilterAssignee={setFilterAssignee}
      />

      <div className="mt-8">
        <KanbanBoard 
          filteredTasks={filteredTasks}
          onEdit={openEditModal}
          onDelete={handleDeleteTask}
          onMovePosition={moveTaskPosition}
          onChangeStatus={handleChangeStatus}
        />
      </div>

      {showModal && (
        <TaskModal 
          editingTask={editingTask}
          title={title} setTitle={setTitle}
          assignee={assignee} setAssignee={setAssignee}
          priority={priority} setPriority={setPriority}
          status={status} setStatus={setStatus}
          onClose={() => setShowModal(false)}
          onSave={handleSaveTask}
        />
      )}
    </div>
  );
}