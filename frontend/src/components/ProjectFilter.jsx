import { projectCategories } from '../data/projects'

export default function ProjectFilter({ activeFilter, onFilterChange }) {
  return (
    <div className="flex flex-wrap justify-center gap-2 mb-10">
      {projectCategories.map((category) => (
        <button
          key={category}
          onClick={() => onFilterChange(category)}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
            activeFilter === category
              ? 'bg-[var(--color-primary)] text-white shadow-lg shadow-[var(--color-primary)]/20'
              : 'bg-[var(--color-bg-card)] text-[var(--color-text-secondary)] border border-[var(--color-border)] hover:border-[var(--color-primary)]/30 hover:text-white'
          }`}
          aria-pressed={activeFilter === category}
        >
          {category}
        </button>
      ))}
    </div>
  )
}
