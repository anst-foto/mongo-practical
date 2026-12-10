// Егоров Павел, группа РПО-23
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
])

// A2. Добавьте три фильма из таблицы через insertOne

db.movies.insertOne({
  title: "Зелёная миля", year: 1999, genres: ["драма", "фэнтези"],
  rating: 9.1, durationMin: 189, views: 640000, available: false,
  director: { name: "Фрэнк Дарабонт", country: "США" }
});

db.movies.insertOne({
  title: "Отель Гранд Будапешт", year: 2014, genres: ["комедия", "драма"],
  rating: 8.1, durationMin: 99, views: 720000, available: true,
  director: { name: "Уэс Андерсон", country: "США" }
});

db.movies.insertOne({
  title: "Паразиты", year: 2019, genres: ["драма", "триллер"],
  rating: 8.5, durationMin: 132, views: 1800000, available: true,
  director: { name: "Пон Джун Хо", country: "Республика Корея" }
});

// A3. Проверьте количество документов
print("A3 count:", db.movies.countDocuments());

// B1–B7. Поисковые запросы ($gte, $regex, $all, проекция, sort, limit)
print("B1:", db.movies.find({ genres: "фантастика" }).count());
print("B2:", db.movies.find({ rating: { $gte: 8.8 } }).count());
print("B3:", db.movies.find({ durationMin: { $lt: 150 } }).count());
print("B4:", db.movies.find({ year: { $gte: 1990, $lte: 2010 } }).count());
print("B5:", db.movies.find({ title: { $regex: /матрица/i } }).count());
print("B6:");
printjson(db.movies.find({ genres: "фантастика", rating: { $gte: 8.7 } }, { title: 1, rating: 1, _id: 0 }).sort({ rating: -1 }).limit(2).toArray());
print("B7:", db.movies.find({ "director.country": "США" }).count());

// C1–C4. Обновление данных (updateOne, updateMany, upsert, $inc, $push)

db.movies.updateOne({ title: "Матрица" }, { $inc: { rating: 0.1 } });
db.movies.updateMany({ year: { $lt: 2000 } }, { $push: { tags: "классика" } });
print("C3:");
printjson(db.movies.updateMany({ views: { $lt: 1000000 } }, { $set: { available: false } }));
print("C4:");
printjson(db.movies.updateOne(
  { title: "Дюна" },
  { $set: { year: 2021, genres: ["фантастика"], rating: 8.3, durationMin: 155, views: 2600000, available: true, director: { name: "Дени Вильнёв", country: "США" } } },
  { upsert: true }
));

// D1–D3. Проверка состояния и удаление (countDocuments, find, deleteMany)
print("D1 available:", db.movies.countDocuments({ available: true }));
print("D2:");
printjson(db.movies.find({ available: true }, { title: 1, _id: 0 }).sort({ title: 1 }).toArray());
print("D3:");
printjson(db.movies.deleteMany({ rating: { $lt: 8.2 } }));

// E. Вариант 2 + Бонус
db.movies.updateMany({ available: true }, { $mul: { views: 1.1 } });
print("E2:");
printjson(db.movies.find({ available: true, durationMin: { $gt: 150 } }).toArray());
print("Bonus:");
printjson(db.movies.find({ tags: { $exists: false } }, { title: 1, _id: 0 }).toArray());
