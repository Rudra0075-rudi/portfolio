export default function ExternalLink({ href, children, className = "" }) {
  return (
    <a href={href} target="_blank" rel="noreferrer" className={`link ${className}`}>
      {children}
      <span aria-hidden="true"> ↗</span>
    </a>
  );
}
