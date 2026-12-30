import { Link } from "react-router-dom";
import { Scramble } from "../components/fx";

export default function NotFound() {
  return (
    <div className="page py-24">
      <p className="label">
        <span className="text-hot">ERR 404</span> · no signal
      </p>
      <h1 className="mt-6 font-display text-5xl font-light uppercase tracking-tight md:text-7xl">
        <Scramble auto text="Signal lost" />
      </h1>
      <p className="mt-6 text-muted">
        This page doesn&apos;t exist, or it moved. Try the{" "}
        <Link to="/projects" className="link text-ink">
          project archive
        </Link>{" "}
        or head back{" "}
        <Link to="/" className="link text-ink">
          home
        </Link>
        .
      </p>
    </div>
  );
}
