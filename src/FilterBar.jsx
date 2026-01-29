function FilterBar({ filter, onFilterChange, activeCount }) {
  return (
    <div className="filter-bar">
      <div className="filter-buttons">
        <button
          onClick={() => onFilterChange('all')}
          className={filter === 'all' ? 'active' : ''}
        >
          All
        </button>
        <button
          onClick={() => onFilterChange('active')}
          className={filter === 'active' ? 'active' : ''}
        >
          Active
        </button>
        <button
          onClick={() => onFilterChange('completed')}
          className={filter === 'completed' ? 'active' : ''}
        >
          Completed
        </button>
      </div>
      <div className="task-count">
        {activeCount} item{activeCount !== 1 ? 's' : ''} left
      </div>
    </div>
  )
}

export default FilterBar