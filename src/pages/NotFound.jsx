import { PageLink as Link } from '../components/PageLink';

export default function NotFound() {
  return (
    <section className="page">
      <h1>Page not found</h1>
      <Link className="btn" to="/">Back to home</Link>
    </section>
  );
}
