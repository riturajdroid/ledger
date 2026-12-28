"use client";

export default function InvoicesError({ retry }: { retry: () => void }) {
  return (
    <main>
      <h2>Something went wrong.</h2>
      <button onClick={() => retry()}>Try again</button>
    </main>
  );
}