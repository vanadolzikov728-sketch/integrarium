import { Trainer } from "@/components/trainer";

export default function Home() {
  return (
    <main className="page">
      <header className="hero">
        <div className="hero__glow" aria-hidden />
        <p className="hero__brand">Интеграрий</p>
        <h1 className="hero__title">Запоминайте формулы через угадывание</h1>
        <p className="hero__lead">
          Интегралы, дифференциалы, производные и формулы сложной функции u(x) —
          выбирайте, что учить прямо сейчас. Ошибки уходят в «для запоминания»
          и ждут повторения.
        </p>
      </header>

      <Trainer />

      <footer className="page-footer">
        Список сохраняется в браузере. Можно тренировать только промахи.
      </footer>
    </main>
  );
}
