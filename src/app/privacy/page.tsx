import Link from "next/link";

export const metadata = {
  title: "Политика конфиденциальности — Vysota 1375",
};

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-ivory px-6 py-24">
      <div className="mx-auto max-w-2xl">
        <Link
          href="/"
          className="text-xs tracking-[0.12em] uppercase text-stone transition-opacity hover:opacity-60"
        >
          ← Vysota 1375
        </Link>
        <h1 className="mt-8 font-serif text-4xl font-light text-charcoal">
          Политика конфиденциальности
        </h1>
        <div className="mt-8 space-y-4 text-sm leading-relaxed text-stone">
          <p>
            ООО «Высота 1375» обрабатывает персональные данные в соответствии с
            Федеральным законом № 152-ФЗ «О персональных данных».
          </p>
          <p>
            Мы собираем данные, которые вы предоставляете при бронировании и
            отправке формы обратной связи: имя, email, даты заезда и сообщение.
          </p>
          <p>
            Данные используются исключительно для обработки запросов и
            бронирований. Мы не передаём их третьим лицам без вашего согласия,
            за исключением случаев, предусмотренных законом.
          </p>
          <p>
            По вопросам обработки данных:{" "}
            <a href="mailto:info@v1375.ru" className="text-charcoal">
              info@v1375.ru
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
