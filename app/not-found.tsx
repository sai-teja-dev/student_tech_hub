import Link from "next/link";

export default function NotFound() {
  return (
    <div className="section-padding bg-white">
      <div className="container-main text-center">
        <h1 className="text-4xl font-bold text-text">Page Not Found</h1>
        <p className="mt-4 text-text-muted">
          The page you are looking for does not exist or may have moved.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-text hover:bg-primary-dark"
        >
          Return Home
        </Link>
      </div>
    </div>
  );
}
