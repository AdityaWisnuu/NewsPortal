export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4">
      <div className="text-center">
        <h1 className="text-9xl font-bold text-primary font-mono">404</h1>
        <h2 className="text-3xl font-serif text-white mt-4 mb-6">
          Article Not Found
        </h2>
        <p className="text-slate-400 mb-8">
          The article you&apos;re looking for doesn&apos;t exist in our
          archives.
        </p>
        <a
          href="/"
          className="inline-block px-6 py-3 bg-primary text-background-dark font-bold text-sm uppercase tracking-wider rounded hover:bg-primary/90 transition-colors"
        >
          Return to Homepage
        </a>
      </div>
    </div>
  );
}
