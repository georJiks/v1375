import Link from "next/link";

export const metadata = {
  title: "Условия использования — Vysota 1375",
};

export default function TermsPage() {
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
          Условия использования
        </h1>
        <div className="mt-8 space-y-4 text-sm leading-relaxed text-stone">
          <p>
            Используя сайт v1375.ru, вы соглашаетесь с настоящими условиями.
            Информация на сайте носит ознакомительный характер и может быть
            изменена без предварительного уведомления.
          </p>
          <p>
            Бронирование подтверждается только после получения официального
            подтверждения от администрации комплекса. Условия отмены и оплаты
            определяются при бронировании.
          </p>
          <p>
            Все материалы сайта (тексты, фотографии, видео) защищены авторским
            правом и не могут быть использованы без письменного разрешения ООО
            «Высота 1375».
          </p>
        </div>
      </div>
    </div>
  );
}
