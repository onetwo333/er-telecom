import Link from "next/link";
import { Waypoints } from "lucide-react";

export default function NotFound() {
  return (
    <main className="flex min-h-[100svh] flex-col items-center justify-center px-6 text-center">
      <span className="grid h-16 w-16 place-items-center rounded-2xl bg-gradient-to-br from-primary to-secondary text-[var(--base)]">
        <Waypoints size={30} strokeWidth={2.2} />
      </span>
      <h1 className="mt-8 font-mono text-6xl font-bold tracking-tight">
        4<span className="text-gradient">0</span>4
      </h1>
      <p className="mt-4 max-w-sm text-muted">
        Сигнал не дошёл: такой страницы нет. Затухание на этой трассе превысило
        бюджет.
      </p>
      <Link
        href="/"
        className="glow-primary mt-8 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-primary to-secondary px-6 py-3 font-semibold text-[var(--base)] transition-transform hover:scale-[1.02]"
      >
        Вернуться на главную
      </Link>
    </main>
  );
}
