import { Trainer } from "@/components/trainer";

export default function Home() {
  return (
    <main className="page">
      <header className="hero">
        <div className="hero__glow" aria-hidden />
        <p className="hero__brand">Интеграрий</p>
        <h1 className="hero__title">Запоминайте формулы через угадывание</h1>
        <p className="hero__lead">
          Смотрите интеграл или дифференциал, выбирайте верный ответ. Ошибки
          переносятся в блок «для запоминания» — и остаются там, пока вы их не
          выучите.
        </p>
      </header>

      <Trainer />

      <footer className="page-footer">
        Список сохраняется в браузере. Можно тренировать только промахи.
      </footer>
    </main>
  );
}
