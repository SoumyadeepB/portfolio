import { PROJECTS } from './projects.data'
import { useProjectBrowser } from './useProjectBrowser'

function ProjectList({ activeIndex, onSelect }) {
  return (
    <nav className="terminal-sidebar" aria-label="Project list">
      <div className="terminal-sidebar-header">
        <span className="terminal-prompt">$</span>
        <span>ls projects/</span>
        <span className="terminal-cursor" aria-hidden="true" />
      </div>
      <ul className="terminal-file-list">
        {PROJECTS.map((project, index) => (
          <li key={project.slug}>
            <button
              type="button"
              className={`terminal-file-item ${index === activeIndex ? 'terminal-file-active' : ''}`}
              onClick={() => onSelect(index)}
              aria-current={index === activeIndex ? 'true' : undefined}
            >
              <span className="terminal-file-arrow" aria-hidden="true">
                {index === activeIndex ? '▸' : '\u00A0'}
              </span>
              <span className="terminal-file-name">{project.file.split('/').pop()}</span>
            </button>
          </li>
        ))}
      </ul>
    </nav>
  )
}

function ProjectDetail({ project }) {
  return (
    <div className="terminal-detail" key={project.slug} aria-live="polite">
      <div className="terminal-command">
        <span className="terminal-prompt">$</span>
        <span className="terminal-typing">cat {project.file}</span>
      </div>
      <div className="terminal-detail-content">
        <p className="terminal-label">{project.category}</p>
        <h3 className="terminal-title">{project.title}</h3>
        <p className="terminal-summary">{project.summary}</p>
        <div className="terminal-detail-meta">
          <div>
            <p className="terminal-label">Stack</p>
            <div className="terminal-tags">
              {project.stack.map((item) => <span key={item}>{item}</span>)}
            </div>
          </div>
          <div>
            <p className="terminal-label">Build Notes</p>
            <ul className="terminal-log">
              {project.log.map((line) => <li key={line}>{line}</li>)}
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function ProjectTerminal() {
  const browser = useProjectBrowser(PROJECTS)

  return (
    <div
      className="terminal-shell"
      tabIndex={0}
      onFocus={() => browser.setFocused(true)}
      onBlur={() => browser.setFocused(false)}
      onKeyDown={browser.handleKeyDown}
      role="region"
      aria-label="Interactive project browser. Use arrow keys to navigate."
    >
      <div className="terminal-topbar">
        <div className="terminal-dots" aria-hidden="true"><span /><span /><span /></div>
        <span className="terminal-path">~/projects</span>
        <span className="terminal-hint">{browser.focused ? '↑↓ navigate' : 'click to focus'}</span>
      </div>

      <div className="terminal-shell-body">
        <ProjectList activeIndex={browser.activeIndex} onSelect={browser.select} />
        <ProjectDetail project={browser.project} />
      </div>

      <div className="terminal-statusbar">
        <span>{browser.activeIndex + 1}/{PROJECTS.length}</span>
        <span className="terminal-statusbar-file">{browser.project.file}</span>
        <span>{browser.project.category}</span>
      </div>
    </div>
  )
}
