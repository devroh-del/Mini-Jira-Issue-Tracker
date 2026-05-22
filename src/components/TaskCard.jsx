import React from 'react';

export default function TaskCard({ 
  task, 
  index, 
  maxIndex, 
  onEdit, 
  onDelete, 
  onMovePosition, 
  onChangeStatus 
}) {
  
  // Dynamic background styling helper based on task priority level
  const getPriorityStyle = (priority) => {
    switch (priority?.toLowerCase()) {
      case 'high':
        return 'bg-red-500/10 text-red-400 border-red-500/20';
      case 'medium':
        return 'bg-amber-500/10 text-amber-400 border-amber-500/20';
      case 'low':
        return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20';
      default:
        return 'bg-slate-500/10 text-slate-400 border-slate-500/20';
    }
  };

  return (
    <div className="bg-slate-950 p-4 rounded-lg border border-slate-800/80 shadow-md hover:border-slate-700/80 transition-all group">
      {/* Header Section: Title and Priority Badge */}
      <div className="flex items-start justify-between gap-2 mb-3">
        <h3 className="font-medium text-slate-200 text-sm leading-snug wrap-break-word max-w-[70%]">
          {task.title}
        </h3>
        <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded border ${getPriorityStyle(task.priority)}`}>
          {task.priority}
        </span>
      </div>

      {/* Body Section: Assignee Information */}
      <div className="mb-4">
        <span className="text-[11px] font-medium text-slate-500 uppercase tracking-wider block mb-0.5">
          Assignee
        </span>
        <span className="text-xs text-slate-300 font-semibold">
          {task.assignee}
        </span>
      </div>

      {/* Footer Controls: CRUD Actions and Workflow Navigation */}
      <div className="flex items-center justify-between border-t border-slate-900 pt-3">
        {/* Left Side: Edit & Delete (CRUD) */}
        <div className="flex items-center space-x-3 text-xs">
          <button 
            onClick={() => onEdit(task)}
            className="text-slate-400 hover:text-blue-400 font-medium transition-colors"
          >
            Edit
          </button>
          <button 
            onClick={() => onDelete(task.id)}
            className="text-slate-500 hover:text-red-400 font-medium transition-colors"
          >
            Delete
          </button>
        </div>

        {/* Right Side: Directional Control Buttons */}
        <div className="flex items-center space-x-1 opacity-80 group-hover:opacity-100 transition-opacity">
          
          {/* Vertical Index Reordering: Move Up (▲) */}
          {index > 0 && (
            <button 
              onClick={() => onMovePosition(index, 'up', task.status)}
              className="px-1.5 py-0.5 rounded bg-slate-900 border border-slate-800 hover:bg-slate-800 text-slate-400 hover:text-slate-200 text-[10px] font-bold"
              title="Move position up"
            >
              ▲
            </button>
          )}

          {/* Vertical Index Reordering: Move Down (▼) */}
          {index < maxIndex && (
            <button 
              onClick={() => onMovePosition(index, 'down', task.status)}
              className="px-1.5 py-0.5 rounded bg-slate-900 border border-slate-800 hover:bg-slate-800 text-slate-400 hover:text-slate-200 text-[10px] font-bold"
              title="Move position down"
            >
              ▼
            </button>
          )}

          {/* Horizontal Column Pipeline: Move Stage Backwards (‹) */}
          {task.status !== 'backlog' && (
            <button 
              onClick={() => {
                let prevStatus = 'backlog';
                if (task.status === 'done') prevStatus = 'in-progress';
                if (task.status === 'in-progress') prevStatus = 'todo';
                onChangeStatus(task.id, prevStatus);
              }}
              className="px-2 py-0.5 rounded bg-slate-900 border border-slate-800 hover:bg-slate-800 text-blue-400 hover:text-blue-300 text-xs font-bold"
              title="Move stage back"
            >
              ‹
            </button>
          )}

          {/* Horizontal Column Pipeline: Move Stage Forward (›) */}
          {task.status !== 'done' && (
            <button 
              onClick={() => {
                let nextStatus = 'done';
                if (task.status === 'backlog') nextStatus = 'todo';
                if (task.status === 'todo') nextStatus = 'in-progress';
                if (task.status === 'in-progress') nextStatus = 'done';
                onChangeStatus(task.id, nextStatus);
              }}
              className="px-2 py-0.5 rounded bg-slate-900 border border-slate-800 hover:bg-slate-800 text-blue-400 hover:text-blue-300 text-xs font-bold"
              title="Move stage forward"
            >
              ›
            </button>
          )}

        </div>
      </div>
    </div>
  );
}