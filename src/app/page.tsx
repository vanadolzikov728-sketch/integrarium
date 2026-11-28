import { AppShell } from "@/components/app-shell";

export default function Home() {
  return (
    <main className="page">
      <header className="hero">
        <div className="hero__glow" aria-hidden />
        <p className="hero__brand">Интеграрий</p>
        <h1 className="hero__title">Формулы, интегралы и пределы</h1>
        <p className="hero__lead">
          Запоминайте таблицу через угадывание, разбирайте методы интегралов и
          пределы: теория и практика по уровням сложности.
        </p>
      </header>

      <AppShell />
    </main>
  );
}
