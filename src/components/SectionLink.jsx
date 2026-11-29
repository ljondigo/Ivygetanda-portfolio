import { Link, useLocation } from 'react-router-dom';

/**
 * Link to a home-page section. On the home page it is a plain in-page anchor
 * (native smooth scroll); elsewhere it routes client-side to "/#id" and the
 * ScrollManager scrolls to the section once it has rendered.
 */
export default function SectionLink({ id, children, ...props }) {
  const { pathname } = useLocation();
  if (pathname === '/') {
    return (
      <a href={`#${id}`} {...props}>
        {children}
      </a>
    );
  }
  return (
    <Link to={{ pathname: '/', hash: `#${id}` }} {...props}>
      {children}
    </Link>
  );
}
