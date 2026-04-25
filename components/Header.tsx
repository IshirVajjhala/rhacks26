import Link from "next/link";

export function Header() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link href="/" className="brand">
          NutriScope
        </Link>
        <nav className="header-nav">
          <Link href="/analyze">Analyze</Link>
          <Link href="/results">Sample Results</Link>
        </nav>
      </div>
    </header>
  );
}
