export function Loading() {
  return (
    <div role="status" className="grid place-items-center py-16">
      <span className="size-8 animate-spin rounded-full border-4 border-line border-t-grass" />
      <span className="sr-only">Loading</span>
    </div>
  );
}

export function ErrorMessage({ error }) {
  return (
    <p role="alert" className="card border-red-300 p-8 text-center text-red-700">
      {error.message}
    </p>
  );
}

export function Empty({ children }) {
  return <p className="card p-8 text-center text-muted">{children}</p>;
}
