import { useInView } from '../hooks/useInView'
import { cx } from '@/lib/classNames'

export function Reveal({
  as: Component = 'div',
  children,
  className,
  delay = 0,
  style,
  threshold = 0.15,
  ...props
}) {
  const [ref, visible] = useInView({ threshold })

  return (
    <Component
      ref={ref}
      className={cx('fade-in', visible && 'visible', className)}
      style={{ transitionDelay: `${delay}ms`, ...style }}
      {...props}
    >
      {children}
    </Component>
  )
}
