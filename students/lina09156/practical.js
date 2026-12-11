// Рымарева Алина Николаевна, группа 9/4-РПО-23/1

db.movies.drop();

// A1. Загрузка 7 фильмов
db.movies.insertMany([
  { title: "Побег из Шоушенка", year: 1994, genres: ["драма"],
    rating: 9.3, durationMin: 142, views: 1250000, available: true,
    director: { name: "Фрэнк Дарабонт", country: "США" } },
  { title: "Крёстный отец", year: 1972, genres: ["драма", "криминал"],
    rating: 9.2, durationMin: 175, views: 980000, available: true,
    director: { name: "Фрэнсис Форд Коппола", country: "США" } },
  { title: "Тёмный рыцарь", year: 2008, genres: ["боевик", "драма"],
    rating: 9.0, durationMin: 152, views: 2100000, available: true,
    director: { name: "Кристофер Нолан", country: "Великобритания" } },
  { title: "Криминальное чтиво", year: 1994, genres: ["криминал"],
    rating: 8.9, durationMin: 154, views: 870000, available: false,
    director: { name: "Квентин Тарантино", country: "США" } },
  { title: "Интерстеллар", year: 2014, genres: ["фантастика", "драма"],
    rating: 8.7, durationMin: 169, views: 3400000, available: true,
    director: { name: "Кристофер Нолан", country: "США" } },
  { title: "Матрица", year: 1999, genres: ["фантастика", "боевик"],
    rating: 8.7, durationMin: 136, views: 2900000, available: true,
    director: { name: "Лана и Лилли Вачовски", country: "США" } },
  { title: "Начало", year: 2010, genres: ["фантастика", "боевик"],
    rating: 8.8, durationMin: 148, views: 3100000, available: true,
    director: { name: "Кристофер Нолан", country: "США" } }
]);

// A2. Добавление оставшихся 3 фильмов
db.movies.insertOne({ title: "Зелёная миля", year: 1999, genres: ["драма", "фэнтези"],
  rating: 9.1, durationMin: 189, views: 640000, available: false,
  director: { name: "Фрэнк Дарабонт", country: "США" } });

db.movies.insertOne({ title: "Отель Гранд Будапешт", year: 2014, genres: ["комедия", "драма"],
  rating: 8.1, durationMin: 99, views: 720000, available: true,
  director: { name: "Уэс Андерсон", country: "США" } });

db.movies.insertOne({ title: "Паразиты", year: 2019, genres: ["драма", "триллер"],
  rating: 8.5, durationMin: 132, views: 1800000, available: true,
  director: { name: "Пон Джун Хо", country: "Республика Корея" } });

// A3. Проверка количества (должно быть 10) -> СКРИНШОТ a3.png
db.movies.countDocuments();

// B1. Все фильмы жанра «фантастика»
db.movies.find({ genres: "фантастика" });

// B2. Фильмы с рейтингом не ниже 8.8
db.movies.find({ rating: { $gte: 8.8 } });

// B3. Фильмы короче 150 минут
db.movies.find({ durationMin: { $lt: 150 } });

// B4. Фильмы, выпущенные с 1990 по 2010 год включительно
db.movies.find({ year: { $gte: 1990, $lte: 2010 } });

// B5. Фильм, в названии которого встречается «матрица» (без учёта регистра)
db.movies.find({ title: { $regex: "матрица", $options: "i" } });

// B6. Жанр «фантастика» и рейтинг ≥ 8.7: сортировка по убыванию, лимит 2, без _id -> СКРИНШОТ b6.png
db.movies.find(
  { genres: "фантастика", rating: { $gte: 8.7 } },
  { _id: 0, title: 1, rating: 1 }
).sort({ rating: -1 }).limit(2);

// B7. Фильмы, снятые в США -> СКРИНШОТ b7.png
db.movies.find({ "director.country": "США" });

// C1. Повысьте рейтинг «Матрицы» на 0.1
db.movies.updateOne({ title: "Матрица" }, { $inc: { rating: 0.1 } });

// C2. Добавьте тег "классика" фильмам до 2000 года
db.movies.updateMany({ year: { $lt: 2000 } }, { $push: { tags: "классика" } });

// C3. Сделайте недоступными фильмы с просмотрами < 1 000 000 -> СКРИНШОТ c3.png
db.movies.updateMany(
  { views: { $lt: 1000000 } },
  { $set: { available: false } }
);

// C4. Добавьте фильм «Дюна» через upsert -> СКРИНШОТ c4.png
db.movies.updateOne(
  { title: "Дюна" },
  { $set: {
      title: "Дюна", year: 2021, genres: ["фантастика"],
      rating: 8.3, durationMin: 155, views: 2600000, available: true,
      director: { name: "Дени Вильнёв", country: "США" }
  } },
  { upsert: true }
);

// D1. Посчитайте, сколько фильмов сейчас доступно в подписке (должно быть 7)
db.movies.countDocuments({ available: true });

// D2. Выведите названия доступных фильмов в алфавитном порядке
db.movies.find({ available: true }, { _id: 0, title: 1 }).sort({ title: 1 });

// D3. Удалите фильмы с рейтингом ниже 8.2 -> СКРИНШОТ d3.png
db.movies.deleteMany({ rating: { $lt: 8.2 } });

// --- ВАРИАНТ 3 ---
// Задание 1: Добавьте тег "топ" фильмам с просмотрами > 2 000 000
db.movies.updateMany(
  { views: { $gt: 2000000 } },
  { $push: { tags: "топ" } }
);

// Задание 2: Найдите фильмы, у которых в genres есть и «драма», и «фантастика»
db.movies.find({ genres: { $all: ["драма", "фантастика"] } });

// БОНУС: Найдите фильмы, у которых поле tags отсутствует
db.movies.find({ tags: { $exists: false } });
