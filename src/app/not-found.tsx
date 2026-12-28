import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return <main id="main-content" className="inner-page not-found" tabIndex={-1}><section className="container inner-intro"><p className="kicker"><span /> 404</p><h1>Page not found<span className="accent">.</span></h1><p>Go back to the portfolio or browse the project archive.</p><div className="hero-actions"><Link href="/" className="button button-accent"><ArrowLeft size={18} /> Home</Link><Link href="/work" className="button button-quiet">Project archive</Link></div></section></main>;
}
