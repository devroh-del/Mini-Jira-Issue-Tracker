import React from 'react';
import TaskCard from './TaskCard';

export default function KanbanBoard({ filteredTasks, onEdit, onDelete, onMovePosition, onChangeStatus }) {
  const columns = [
    {id: 'backlog', title: 'Backlof'},
    { id: 'todo', title: 'Todo' },
    { id: 'in-progress', title: 'In Progress' },
    { id: 'done', title: 'Done' },
  ];

  return (
    <main className="grid grid-cols-1 md:grid-cols-4 gap-4 max-w-7xl mx-auto items-start">
      {columns.map(col => {
        const columnTasks = filteredTasks.filter(t => t.status === col.id);

        return (
          <div key={col.id} className="bg-slate-800/60 border border-slate-800 rounded-xl p-4 min-h-137.5 flex flex-col">
            <div className="flex justify-between items-center mb-4 pb-2 border-b border-slate-700/30">
              <h2 className="font-semibold text-slate-300 text-sm tracking-wide uppercase">{col.title}</h2>
              <span className="bg-slate-700/60 text-slate-300 text-xs px-2 py-0.5 rounded-full font-medium">
                {columnTasks.length}
              </span>
            </div>

            <div className="space-y-3 grow">
              {columnTasks.length === 0 ? (
                <div className="h-32 border border-dashed border-slate-800 rounded-lg flex items-center justify-center text-xs text-slate-500">
                  Empty Column
                </div>
              ) : (
                columnTasks.map((task, index) => (
                  <TaskCard
                    key={task.id}
                    task={task}
                    index={index}
                    maxIndex={columnTasks.length - 1}
                    onEdit={onEdit}
                    onDelete={onDelete}
                    onMovePosition={onMovePosition}
                    onChangeStatus={onChangeStatus}
                  />
                ))
              )}
            </div>
          </div>
        );
      })}
    </main>
  );
}