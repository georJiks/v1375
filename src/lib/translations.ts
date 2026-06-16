export type Locale = "ru" | "en";

export const translations = {
  ru: {
    meta: {
      title: "Высота 1375 — премиальный комплекс в Осетии",
      description:
        "Гостиничный комплекс на высоте 1375 м в селе Даргавс. Проживание, ресторан и путешествия к самым знаковым местам Северной Осетии.",
    },
    nav: {
      accommodation: "Проживание",
      restaurant: "Ресторан",
      beyond: "За пределами",
      about: "О комплексе",
      reviews: "Отзывы",
      contact: "Контакты",
    },
    hero: {
      tagline: "1375 метров над уровнем моря · село Даргавс",
      scroll: "Листайте вниз",
    },
    booking: {
      checkIn: "Заезд",
      checkOut: "Выезд",
      guests: "Гости",
      adults: "Взрослые",
      children: "Дети",
      book: "Забронировать",
      checkAvailability: "Проверить наличие",
      title: "Бронирование",
      subtitle: "Выберите даты и количество гостей",
      selectDates: "Выберите даты",
      confirm: "Продолжить",
      close: "Закрыть",
      placeholder:
        "Система бронирования будет подключена к PMS. Укажите даты — мы проверим наличие.",
      success: "Запрос отправлен. Мы свяжемся с вами для подтверждения.",
    },
    accommodation: {
      title: "Проживание",
      intro:
        "Комплекс расположен на гребне, где утренний туман поднимается из ущелья, а вечером горы окрашиваются в медный свет. Каждый номер — это окно в пейзаж, а не просто место для сна.",
      rooms: [
        {
          name: "Стандарт",
          description:
            "Утренний свет входит через панорамное остекление. Линия хребта — на уровне глаз. Тишина — главное удобство.",
          detail: "Двуспальная кровать · вид на горы · 28 м²",
        },
        {
          name: "Превосходный",
          description:
            "Просторный номер с террасой, где можно пить кофе в тишине, пока облака медленно обтекают склоны.",
          detail: "Терраса · панорамный вид · 38 м²",
        },
        {
          name: "Сьют",
          description:
            "Отдельная гостиная, камин и панорама на Кавказский хребет. Для тех, кто приезжает ненадолго, но хочет остаться подольше.",
          detail: "Гостиная · камин · 52 м²",
        },
      ],
      cta: "Выбрать номер",
    },
    restaurant: {
      title: "Ресторан",
      intro:
        "Кухня Высоты 1375 строится на осетинских продуктах: сыр с альпийских пастбищ, мясо местного разведения, травы, собранные на склонах. Меню меняется с сезоном — так же, как меняется свет в горах.",
      atmosphere:
        "Зал открыт на террасу. За стеклом — некрополь и хребет. Ужин здесь — не перерыв между экскурсиями, а часть путешествия.",
      hours: "Завтрак 8:00–10:30 · Обед 13:00–16:00 · Ужин 19:00–22:00",
      menu: "Сезонное меню",
      reserve: "Забронировать стол",
    },
    beyond: {
      title: "За пределами Высоты 1375",
      intro:
        "Северная Осетия — древняя, драматичная, ещё не до конца открытая. Высота 1375 — точка, из которой начинается знакомство с местами, ради которых сюда едут.",
      closing: "Это не экскурсии. Это причина, по которой вы приехали.",
      destinations: [
        {
          name: "Аланский Успенский монастырь",
          fact: "Самый высокогорный православный монастырь в России",
          description:
            "Каменные стены на фоне неба. Монастырь стоит на высоте, где воздух разрежен, а тишина — почти осязаема. Веками здесь вёлся монашеский подвиг в сердце Кавказа. Путь от комплекса занимает около 40 минут на автомобиле по горной дороге.",
          distance: "40 минут на автомобиле",
        },
        {
          name: "Водопады Мидаграбин",
          fact: "Самые высокие водопады в Европе",
          description:
            "Ледниковая вода обрушивается с высоты в несколько сотен метров. Грохот воды слышен задолго до того, как вы увидите сами каскады. Это сырая, необузданная сила Кавказа — одно из самых впечатляющих зрелищ региона.",
          distance: "45 минут на автомобиле",
        },
        {
          name: "Даргавский некрополь — «Город мёртвых»",
          fact: "Крупнейший средневековый некрополь на Северном Кавказе",
          description:
            "Каменные башни-склепы стоят в тумане, как молчаливые свидетели осетинской истории. Памятник федерального значения — в нескольких минутах ходьбы от комплекса. Рассвет и закат здесь — особенные часы.",
          distance: "12 минут пешком",
        },
      ],
    },
    about: {
      title: "О комплексе",
      description:
        "Высота 1375 — гостиничный комплекс в селе Даргавс, на высоте 1375 метров. Архитектура вписана в ландшафт: камень, дерево, стекло. Мы не строили отель в горах — мы открыли окно в них.",
      location: "Республика Северная Осетия — Алания, Пригородный район, с. Даргавс",
      altitude: "Высота: 1375 м",
      checkIn: "Заезд с 15:00",
      checkOut: "Выезд до 12:00",
      directions:
        "Из Владикавказа — 50 км по трассе в сторону Гизельского ущелья. Из аэропорта «Владикавказ» — около 1 часа на автомобиле. Бесплатная парковка на территории.",
    },
    reviews: {
      title: "Отзывы гостей",
      quotes: [
        {
          text: "Проснулись — а за окном туман стелется по башням некрополя. Такого я нигде не видел.",
          author: "Елена К.",
          origin: "Москва",
        },
        {
          text: "Тишина, горы, невероятная кухня. Место, куда хочется вернуться без телефона.",
          author: "Thomas W.",
          origin: "Berlin",
        },
        {
          text: "Мидаграбин — отдельная история. Но началось всё с террасы Высоты 1375 на рассвете.",
          author: "Аслан Т.",
          origin: "Владикавказ",
        },
      ],
      more: "Все отзывы на Ostrovok",
    },
    contact: {
      title: "Контакты",
      phone: "+7 (8672) 00-00-00",
      email: "info@v1375.ru",
      address: "363128, Республика Северная Осетия — Алания, с. Даргавс, ул. Тагаурская, 21а",
      arrival: "Как добраться",
      form: {
        name: "Имя",
        email: "Email",
        message: "Сообщение",
        send: "Отправить",
        sent: "Сообщение отправлено. Мы ответим в ближайшее время.",
      },
    },
    footer: {
      privacy: "Политика конфиденциальности",
      terms: "Условия использования",
      rights: "© 2026 ООО «Высота 1375». Все права защищены.",
    },
    cookie: {
      text: "Мы используем cookies для улучшения работы сайта.",
      accept: "Принять",
    },
  },
  en: {
    meta: {
      title: "Vysota 1375 — Premium Retreat in Ossetia",
      description:
        "A hospitality complex at 1,375 metres in the village of Dargavs. Accommodation, dining, and journeys to North Ossetia's most iconic landmarks.",
    },
    nav: {
      accommodation: "Accommodation",
      restaurant: "Restaurant",
      beyond: "Beyond",
      about: "About",
      reviews: "Reviews",
      contact: "Contact",
    },
    hero: {
      tagline: "1,375 metres above sea level · Dargavs village",
      scroll: "Scroll down",
    },
    booking: {
      checkIn: "Check-in",
      checkOut: "Check-out",
      guests: "Guests",
      adults: "Adults",
      children: "Children",
      book: "Book",
      checkAvailability: "Check availability",
      title: "Reservation",
      subtitle: "Select your dates and number of guests",
      selectDates: "Select dates",
      confirm: "Continue",
      close: "Close",
      placeholder:
        "The booking engine will connect to your PMS. Select dates and we will check availability.",
      success: "Request submitted. We will contact you to confirm.",
    },
    accommodation: {
      title: "Accommodation",
      intro:
        "The complex sits on a ridge where morning mist rises from the gorge and evening light turns the mountains copper. Each room is a window into the landscape — not merely a place to sleep.",
      rooms: [
        {
          name: "Standard",
          description:
            "Morning light enters through floor-to-ceiling glass. The ridge line sits at eye level. Silence is the primary amenity.",
          detail: "Double bed · mountain view · 28 m²",
        },
        {
          name: "Superior",
          description:
            "A spacious room with a terrace where you can drink coffee in stillness as clouds drift slowly across the slopes.",
          detail: "Terrace · panoramic view · 38 m²",
        },
        {
          name: "Suite",
          description:
            "A separate living area, fireplace, and panorama of the Caucasus range. For those who come briefly but wish to stay longer.",
          detail: "Living room · fireplace · 52 m²",
        },
      ],
      cta: "Choose a room",
    },
    restaurant: {
      title: "Restaurant",
      intro:
        "The kitchen at Vysota 1375 is built on Ossetian produce: cheese from alpine pastures, locally raised meat, herbs gathered on the slopes. The menu shifts with the season — as the mountain light does.",
      atmosphere:
        "The dining room opens onto the terrace. Beyond the glass — the necropolis and the ridge. Dinner here is not a pause between excursions; it is part of the journey.",
      hours: "Breakfast 8:00–10:30 · Lunch 13:00–16:00 · Dinner 19:00–22:00",
      menu: "Seasonal menu",
      reserve: "Reserve a table",
    },
    beyond: {
      title: "Beyond Vysota 1375",
      intro:
        "North Ossetia is ancient, dramatic, and still largely undiscovered. Vysota 1375 is the base from which to explore the places you came to see.",
      closing: "These places are not excursions. They are the reason you came.",
      destinations: [
        {
          name: "Alan Holy Dormition Monastery",
          fact: "The highest Orthodox monastery in Russia",
          description:
            "Stone walls against the sky. The monastery stands at an altitude where the air is thin and silence is almost tangible. For centuries, monastic life has continued here in the heart of the Caucasus. The drive from the complex takes approximately 40 minutes along a mountain road.",
          distance: "40 minutes by car",
        },
        {
          name: "Midagrabin Waterfalls",
          fact: "The highest waterfalls in Europe",
          description:
            "Glacial water cascades from heights of several hundred metres. The roar of the falls is heard long before the cascades come into view. This is the raw, untamed power of the Caucasus — one of the region's most striking sights.",
          distance: "45 minutes by car",
        },
        {
          name: "Dargavsky Necropolis — City of the Dead",
          fact: "The largest medieval necropolis in the North Caucasus",
          description:
            "Stone tower-tombs stand in the mist as silent witnesses to Ossetian history. A monument of federal significance — a few minutes' walk from the complex. Dawn and dusk here are hours apart.",
          distance: "12 minutes on foot",
        },
      ],
    },
    about: {
      title: "About the Complex",
      description:
        "Vysota 1375 is a hospitality complex in the village of Dargavs, at an altitude of 1,375 metres. The architecture is woven into the landscape: stone, wood, glass. We did not build a hotel in the mountains — we opened a window into them.",
      location: "Republic of North Ossetia–Alania, Prigorodny District, Dargavs village",
      altitude: "Altitude: 1,375 m",
      checkIn: "Check-in from 3:00 PM",
      checkOut: "Check-out until 12:00 PM",
      directions:
        "From Vladikavkaz — 50 km via the road toward Gizel Gorge. From Vladikavkaz Airport — approximately 1 hour by car. Complimentary parking on site.",
    },
    reviews: {
      title: "Guest Reviews",
      quotes: [
        {
          text: "We woke to mist rolling past the towers of the necropolis. I have never seen anything like it.",
          author: "Elena K.",
          origin: "Moscow",
        },
        {
          text: "Silence, mountains, extraordinary cuisine. A place you want to return to without your phone.",
          author: "Thomas W.",
          origin: "Berlin",
        },
        {
          text: "Midagrabin is a story of its own. But it all began on the terrace of Vysota 1375 at dawn.",
          author: "Aslan T.",
          origin: "Vladikavkaz",
        },
      ],
      more: "All reviews on Ostrovok",
    },
    contact: {
      title: "Contact",
      phone: "+7 (8672) 00-00-00",
      email: "info@v1375.ru",
      address: "363128, Republic of North Ossetia–Alania, Dargavs, Tagaurskaya St., 21a",
      arrival: "Getting here",
      form: {
        name: "Name",
        email: "Email",
        message: "Message",
        send: "Send",
        sent: "Message sent. We will reply shortly.",
      },
    },
    footer: {
      privacy: "Privacy Policy",
      terms: "Terms of Use",
      rights: "© 2026 Vysota 1375 LLC. All rights reserved.",
    },
    cookie: {
      text: "We use cookies to improve your experience on this site.",
      accept: "Accept",
    },
  },
} as const;

export type Translations = (typeof translations)[Locale];
