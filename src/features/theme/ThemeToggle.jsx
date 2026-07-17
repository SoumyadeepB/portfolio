import { MoonIcon, SunIcon } from '@/shared/ui/icons'
import { useTheme } from './useTheme'

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()
  const nextTheme = theme === 'light' ? 'dark' : 'light'

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={`Switch to ${nextTheme} mode`}
      className="theme-toggle"
    >
      {theme === 'light' ? (
        <MoonIcon className="h-[1.1rem] w-[1.1rem]" />
      ) : (
        <SunIcon className="h-[1.1rem] w-[1.1rem]" />
      )}
    </button>
  )
}
