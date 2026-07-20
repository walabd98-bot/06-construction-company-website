import useScrollReveal from '../hooks/useScrollReveal';

/**
 * Generic scroll-reveal wrapper. Wrap any block with <Reveal> to have
 * it fade + rise into place the first time it enters the viewport.
 */
export default function Reveal({ as: Tag = 'div', delay = 0, className = '', children, ...rest }) {
  const [ref, isVisible] = useScrollReveal();
  const delayClass = delay ? `reveal-delay-${delay}` : '';

  return (
    <Tag
      ref={ref}
      className={`reveal ${delayClass} ${isVisible ? 'is-visible' : ''} ${className}`}
      {...rest}
    >
      {children}
    </Tag>
  );
}
