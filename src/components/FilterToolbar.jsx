import React from 'react';

export default function FilterToolbar({ filterPriority, setFilterPriority, filterAssignee, setFilterAssignee }) {
  return (
    <section className="bg-slate-800/40 border border-slate-800 rounded-xl p-4 flex flex-wrap items-center gap-4">
      <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Filters:</span>
      
      <div className="flex items-center gap-2">
        <label className="text-xs text-slate-400">Priority:</label>
        <select
          value={filterPriority}
          onChange={(e) => setFilterPriority(e.target.value)}
          className="bg-slate-900 border border-slate-700 text-xs rounded px-2 py-1 focus:outline-none focus:border-blue-500"
        >
          <option value="All">All Priorities</option>
          <option value="High">High</option>
          <option value="Medium">Medium</option>
          <option value="Low">Low</option>
        </select>
      </div>

      <div className="flex items-center gap-2">
        <label className="text-xs text-slate-400">Assignee:</label>
        <input
          type="text"
          placeholder="Search by assignee..."
          value={filterAssignee}
          onChange={(e) => setFilterAssignee(e.target.value)}
          className="bg-slate-900 border border-slate-700 text-xs rounded px-3 py-1 focus:outline-none focus:border-blue-500 w-44"
        />
      </div>

      {(filterPriority !== 'All' || filterAssignee !== '') && (
        <button 
          onClick={() => { setFilterPriority('All'); setFilterAssignee(''); }}
          className="text-xs text-blue-400 hover:text-blue-300 ml-auto"
        >
          Clear Filters
        </button>
      )}
    </section>
  );
}