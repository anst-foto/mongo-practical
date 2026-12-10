// Валиев Эдгар Альбертович, группа 9/4-РПО-23/1
// Практическая работа: каталог онлайн-кинотеатра
// Запуск: mongosh "mongodb://localhost:27017/cinema" students/<логин>/practical.js
// Команду use в файле не используйте: база задана строкой подключения.

// Повторный запуск должен давать тот же результат
db.movies.drop()

// A1. Загрузите 7 фильмов одним insertMany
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

// A2. Добавьте три фильма из таблицы через insertOne
db.movies.insertOne({ title: "Зелёная миля", year: 1999, genres: ["драма", "фэнтези"],
  rating: 9.1, durationMin: 189, views: 640000, available: false,
  director: { name: "Фрэнк Дарабонт", country: "США" } });

db.movies.insertOne({ title: "Отель Гранд Будапешт", year: 2014, genres: ["комедия", "драма"],
  rating: 8.1, durationMin: 99, views: 720000, available: true,
  director: { name: "Уэс Андерсон", country: "США" } });

db.movies.insertOne({ title: "Паразиты", year: 2019, genres: ["драма", "триллер"],
  rating: 8.5, durationMin: 132, views: 1800000, available: true,
  director: { name: "Пон Джун Хо", country: "Республика Корея" } });

// A3. Проверьте количество документов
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

// B6. Жанр «фантастика» и рейтинг ≥ 8.7: сортировка по рейтингу по убыванию, только 2 первых, поля title и rating, без _id
db.movies.find(
  { genres: "фантастика", rating: { $gte: 8.7 } },
  { _id: 0, title: 1, rating: 1 }
).sort({ rating: -1 }).limit(2);

// B7. Фильмы, снятые в США (вложенное поле director.country)
db.movies.find({ "director.country": "США" });

// C1. Повысьте рейтинг «Матрицы» на 0.1 оператором $inc
db.movies.updateOne({ title: "Матрица" }, { $inc: { rating: 0.1 } });

// C2. Добавьте всем фильмам, выпущенным до 2000 года, тег "классика" одной командой updateMany с $push
db.movies.updateMany(
  { year: { $lt: 2000 } },
  { $push: { tags: "классика" } }
);

// C3. Сделайте недоступными все фильмы с числом просмотров меньше 1 000 000
// matchedCount > modifiedCount: у части документов available уже был false
db.movies.updateMany(
  { views: { $lt: 1000000 } },
  { $set: { available: false } }
);

// C4. Добавьте фильм «Дюна» (2021, фантастика, 8.3, 155 мин, 2 600 000 просмотров, доступен, Дени Вильнёв, США) одной командой updateOne с { upsert: true }
db.movies.updateOne(
  { title: "Дюна" },
  { $set: {
      title: "Дюна", year: 2021, genres: ["фантастика"],
      rating: 8.3, durationMin: 155, views: 2600000, available: true,
      director: { name: "Дени Вильнёв", country: "США" }
  } },
  { upsert: true }
);

// D1. Посчитайте, сколько фильмов сейчас доступно в подписке
db.movies.countDocuments({ available: true });

// D2. Выведите названия доступных фильмов в алфавитном порядке (проекция + сортировка)
db.movies.find({ available: true }, { _id: 0, title: 1 }).sort({ title: 1 });

// D3. Удалите фильмы с рейтингом ниже 8.2
db.movies.deleteMany({ rating: { $lt: 8.2 } });

// E1 (вариант 4). Замените документ «Паразиты» новым: добавьте поле awards: 4 и поднимите рейтинг до 8.6 (replaceOne)
db.movies.replaceOne(
  { title: "Паразиты" },
  {
    title: "Паразиты", year: 2019, genres: ["драма", "триллер"],
    rating: 8.6, durationMin: 132, views: 1800000, available: true,
    director: { name: "Пон Джун Хо", country: "Республика Корея" },
    awards: 4
  }
);

// E2 (вариант 4). Найдите фильмы, снятые не в США (director.country + $ne)
db.movies.find({ "director.country": { $ne: "США" } });

// Бонус. Найдите фильмы, у которых поле tags отсутствует ($exists: false)
db.movies.find({ tags: { $exists: false } });