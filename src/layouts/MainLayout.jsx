import { Header } from "../components/Header";

export function MainLayout({ children }) {
  return (
    <main className="min-h-screen flex flex-col bg-gradient-to-br from-indigo-950 via-slate-900 to-slate-950 text-white">
      <Header />
      {children}
    </main>
  );
}
