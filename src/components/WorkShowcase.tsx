import { useMemo, useState } from 'react';
import { ArrowUpRight, LayoutGrid, List, Search, X } from 'lucide-react';
import type { ProjectCategory, ProjectItem } from '../types/portfolio';
import { countProjectsByCategory, filterProjects } from '../utils/portfolio';
import { ProjectVisual } from './ProjectVisual';

interface WorkShowcaseProps {
  projects: ProjectItem[];
  categories: ProjectCategory[];
  onSelectProject: (project: ProjectItem) => void;
}

export function WorkShowcase({
  projects,
  categories,
  onSelectProject,
}: WorkShowcaseProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const [viewMode, setViewMode] = useState<'grid' | 'index'>('grid');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProjects = useMemo(
    () => filterProjects(projects, activeCategory, searchQuery),
    [projects, activeCategory, searchQuery],
  );

  return (
    <section
      id="work"
      className="mx-auto max-w-[1200px] px-6 py-20 lg:px-8 lg:py-24"
    >
      {/* Section Header */}
      <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <div>
          <p className="text-sm font-medium text-[var(--accent)]">
            Featured Projects
          </p>
          <h2 className="font-display mt-2 text-[clamp(1.85rem,3vw,2.6rem)] leading-[1.12] font-semibold tracking-tight text-[var(--ink-primary)]">
            Real problems, built into working software.
          </h2>
        </div>

        <p className="max-w-[44ch] text-[15px] leading-relaxed text-[var(--ink-muted)]">
          Full-stack web and offline-first mobile applications highlighting authentication, healthcare workflows, and multilingual voice communication.
        </p>
      </div>

      {/* Interactive Toolbar */}
      <div className="mt-10 flex flex-col gap-4 border-y border-[var(--border-subtle)] py-4 lg:flex-row lg:items-center lg:justify-between">
        <div
          role="tablist"
          aria-label="Filter projects by discipline"
          className="flex flex-wrap items-center gap-1 rounded-lg bg-[var(--bg-subtle)] p-1"
        >
          {categories.map((category) => {
            const isActive = activeCategory === category;
            const count = countProjectsByCategory(projects, category);
            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={`cursor-pointer rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] ${
                  isActive
                    ? 'bg-[var(--accent)] text-[var(--accent-ink)] shadow-xs'
                    : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
                }`}
              >
                {category}{' '}
                <span className="ml-1 font-mono text-[11px] opacity-75 tabular-nums">
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-3">
          <div className="relative flex-1 lg:w-60 lg:flex-none">
            <Search
              className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[var(--ink-muted)]"
              aria-hidden="true"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Search stack or project"
              aria-label="Search projects by title or technology"
              className="h-9 w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] pr-8 pl-9 text-xs text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] transition-colors focus:border-[var(--accent)] focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                aria-label="Clear project search"
                onClick={() => setSearchQuery('')}
                className="absolute top-1/2 right-2 -translate-y-1/2 cursor-pointer rounded p-0.5 text-[var(--ink-muted)] hover:text-[var(--ink-primary)]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          <div className="flex items-center rounded-lg bg-[var(--bg-subtle)] p-1">
            <button
              type="button"
              aria-label="Grid view"
              aria-pressed={viewMode === 'grid'}
              onClick={() => setViewMode('grid')}
              className={`cursor-pointer rounded-md p-1.5 transition-colors focus-visible:outline-2 focus-visible:outline-[var(--accent)] ${
                viewMode === 'grid'
                  ? 'bg-[var(--bg-surface)] text-[var(--ink-primary)] shadow-xs'
                  : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
              }`}
            >
              <LayoutGrid className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              aria-label="Index table view"
              aria-pressed={viewMode === 'index'}
              onClick={() => setViewMode('index')}
              className={`cursor-pointer rounded-md p-1.5 transition-colors focus-visible:outline-2 focus-visible:outline-[var(--accent)] ${
                viewMode === 'index'
                  ? 'bg-[var(--bg-surface)] text-[var(--ink-primary)] shadow-xs'
                  : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
              }`}
            >
              <List className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* Empty State */}
      {filteredProjects.length === 0 ? (
        <div className="mt-12 rounded-2xl border border-dashed border-[var(--border-strong)] bg-[var(--bg-surface)] px-6 py-16 text-center">
          <p className="font-display text-lg font-semibold text-[var(--ink-primary)]">
            No projects match that filter.
          </p>
          <p className="mt-2 text-sm text-[var(--ink-muted)]">
            Try clearing your search query or switching back to all disciplines.
          </p>
          <button
            type="button"
            onClick={() => {
              setActiveCategory('All');
              setSearchQuery('');
            }}
            className="mt-5 cursor-pointer rounded-lg bg-[var(--accent)] px-4 py-2 text-xs font-medium text-[var(--accent-ink)] transition-colors hover:bg-[var(--accent-hover)]"
          >
            Reset Filters
          </button>
        </div>
      ) : viewMode === 'grid' ? (
        /* Dynamic Bento Grid */
        <div className="mt-10 grid gap-8 md:grid-cols-2 lg:gap-10">
          {filteredProjects.map((project, idx) => {
            const isLeadWide =
              filteredProjects.length <= 2 ||
              (activeCategory === 'All' && !searchQuery && idx === 0);
            return (
              <article
                key={project.id}
                className={isLeadWide ? 'md:col-span-2' : ''}
              >
                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  aria-label={`Inspect case study: ${project.title}`}
                  className={`group flex h-full w-full cursor-pointer flex-col overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-left transition-colors duration-200 hover:border-[var(--border-strong)] hover:bg-[var(--bg-surface-hover)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)] ${
                    isLeadWide ? 'lg:grid lg:grid-cols-12' : ''
                  }`}
                >
                  <div
                    className={`overflow-hidden bg-[var(--bg-subtle)] ${
                      isLeadWide
                        ? 'aspect-[16/10] lg:col-span-7 lg:aspect-auto lg:min-h-[380px]'
                        : 'aspect-[4/3]'
                    }`}
                  >
                    <ProjectVisual
                      imageUrl={project.imageUrl}
                      visualVariant={project.visualVariant}
                      alt={`${project.title} showcase`}
                      title={project.title}
                      subtitle={project.category}
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  </div>

                  <div
                    className={`flex flex-1 flex-col justify-between gap-6 p-6 sm:p-7 ${
                      isLeadWide ? 'lg:col-span-5 lg:p-9' : ''
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-3 text-xs text-[var(--ink-muted)]">
                        <p className="flex items-center gap-2">
                          <span className="font-mono font-medium text-[var(--accent)] tabular-nums">
                            {project.index}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{project.category}</span>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono tabular-nums">{project.year}</span>
                        </p>
                        <ArrowUpRight
                          className="h-4 w-4 shrink-0 text-[var(--ink-muted)] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent)]"
                          aria-hidden="true"
                        />
                      </div>

                      <h3
                        className={`font-display mt-3 font-semibold tracking-tight text-[var(--ink-primary)] ${
                          isLeadWide ? 'text-2xl lg:text-[1.75rem]' : 'text-xl'
                        }`}
                      >
                        {project.title}
                      </h3>

                      <p className="mt-2.5 text-[15px] leading-relaxed text-[var(--ink-muted)]">
                        {project.subtitle}
                      </p>

                      {isLeadWide && (
                        <p className="mt-4 text-sm leading-relaxed text-[var(--ink-secondary)]">
                          {project.summary}
                        </p>
                      )}
                    </div>

                    <div className="space-y-2.5 border-t border-[var(--border-subtle)] pt-4">
                      <p className="text-sm font-medium leading-snug text-[var(--ink-primary)]">
                        {project.outcome}
                      </p>
                      <p className="text-xs text-[var(--ink-muted)]">
                        {project.stack.slice(0, 4).join(' · ')}
                      </p>
                    </div>
                  </div>
                </button>
              </article>
            );
          })}
        </div>
      ) : (
        /* Editorial Index Table View */
        <div className="mt-8 overflow-x-auto rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-5 py-2 sm:px-7">
          <table className="w-full min-w-[680px] border-collapse text-left">
            <thead>
              <tr className="border-b border-[var(--border-subtle)] text-xs font-medium text-[var(--ink-muted)]">
                <th className="py-3.5 pr-4">No.</th>
                <th className="py-3.5 pr-4">Project</th>
                <th className="py-3.5 pr-4">Discipline</th>
                <th className="py-3.5 pr-4">Client</th>
                <th className="py-3.5 pr-4">Key Stack</th>
                <th className="py-3.5 pr-4 text-right">Year</th>
                <th className="py-3.5 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-subtle)]">
              {filteredProjects.map((project) => (
                <tr
                  key={project.id}
                  className="group transition-colors hover:bg-[var(--bg-surface-hover)]"
                >
                  <td className="py-4 pr-4 font-mono text-xs text-[var(--accent)] tabular-nums">
                    {project.index}
                  </td>
                  <td className="py-4 pr-4">
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="cursor-pointer text-left font-display text-base font-semibold text-[var(--ink-primary)] transition-colors group-hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                    >
                      {project.title}
                    </button>
                  </td>
                  <td className="py-4 pr-4 text-sm text-[var(--ink-muted)]">
                    {project.category}
                  </td>
                  <td className="py-4 pr-4 text-sm text-[var(--ink-muted)]">
                    {project.client}
                  </td>
                  <td className="py-4 pr-4 text-xs text-[var(--ink-muted)]">
                    {project.stack.slice(0, 3).join(' · ')}
                  </td>
                  <td className="py-4 pr-4 text-right font-mono text-xs text-[var(--ink-muted)] tabular-nums">
                    {project.year}
                  </td>
                  <td className="py-4 text-right">
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="inline-flex cursor-pointer items-center gap-1 text-xs font-medium text-[var(--accent)] transition-colors hover:text-[var(--accent-hover)] whitespace-nowrap"
                    >
                      Read
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
