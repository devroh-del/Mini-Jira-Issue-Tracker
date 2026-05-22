import React from 'react';

export default function TaskCard({ task, index, maxIndex, onEdit, onDelete, onMovePosition, onChangeStatus }) {
  return (
    <div className="bg-slate-900 border border-slate-800 hover:border-slate-700 p-4 rounded-lg shadow-sm group transition-all">
      {/* Header row: Title & Label Priority */}
      <div className="flex justify-between items-start gap-2 mb-2">
        <h3 className="font-medium text-slate-200 text-sm wrap-break-word leading-tight">{task.title}</h3>
        <span className={`text-[10px] font-bold px-2 py-0.5 rounded shrink-0 ${
          task.priority === 'High' ? 'bg-red-500/10 text-red-400 border border-red-500/20' :
          task.priority === 'Medium' ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20' :
          'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
        }`}>
          {task.priority}
        </span>
      </div>

      {/* Assignee Details Row */}
      <div className="text-xs text-slate-400 flex items-center gap-1.5 mb-4">
        <span className="text-[10px] text-slate-600 uppercase">Assignee:</span>
        <span className="font-medium text-slate-300">{task.assignee}</span>
      </div>

      {/* Internal Board Sort Control & Workflow Management */}
      <div className="flex items-center justify-between pt-2 border-t border-slate-800/80 text-xs">
        <div className="flex gap-2">
          <button 
            onClick={() => onEdit(task)} 
            className="text-slate-400 hover:text-blue-400 transition-colors text-[11px]"
          >
            Edit
          </button>
          <button 
            onClick={() => onDelete(task.id)} 
            className="text-slate-500 hover:text-red-400 transition-colors text-[11px]"
          >
            Delete
          </button>
        </div>

        {/* Shift Positions Controls */}
        <div className="flex items-center gap-1">
          <button 
            disabled={index === 0}
            onClick={() => onMovePosition(index, 'UP', task.status)}
            className="p-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-400 disabled:opacity-20 text-[10px]"
            title="Move Up inside column"
          >
            ▲
          </button>
          <button 
            disabled={index === maxIndex}
            onClick={() => onMovePosition(index, 'DOWN', task.status)}
            className="p-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-400 disabled:opacity-20 text-[10px]"
            title="Move Down inside column"
          >
            ▼
          </button>

          {task.status !== 'backlog' && (
            <button 
              onClick={() =>(task.id, task.status === 'done' ? 'in-progress' : 'todo')}
              className="px-1.5 py-0.5 rounded bg-slate-800 hover:bg-slate-700 text-blue-400 text-[11px] font-bold ml-1"
              title="Move stage back"
            >
              ‹
            </button>
          )}
          {task.status !== 'todo' && (
            <button 
              onClick={() => onChangeStatus(task.id, task.status === 'done' ? 'in-progress' : 'todo')}
              className="px-1.5 py-0.5 rounded bg-slate-800 hover:bg-slate-700 text-blue-400 text-[11px] font-bold ml-1"
              title="Move stage back"
            >
              ‹
            </button>
          )}
          {task.status !== 'done' && (
            <button 
              onClick={() => onChangeStatus(task.id, task.status === 'todo' ? 'in-progress' : 'done')}
              className="px-1.5 py-0.5 rounded bg-blue-900/40 hover:bg-blue-900/60 text-blue-400 text-[11px] font-bold"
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