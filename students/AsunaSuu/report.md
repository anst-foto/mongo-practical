# Отчёт по практической работе

- **ФИО:** Хасанова Эвелина
- **Группа:** 9/4-РПО-23/1
- **Вариант:** 3
- **Логин GitHub:** AsunaSuu

## Результаты

| Пункт | Команда | Результат (число / названия) |
|---|---|---|
| A3 | `db.movies.countDocuments()` | 10 |
| B1 | `db.movies.find({ genres: "фантастика" })` | 3 фильма (Интерстеллар, Матрица, Начало) |
| B2 | `db.movies.find({ rating: { $gte: 8.8 } })` | 5 фильмов |
| B3 | `db.movies.find({ durationMin: { $lt: 150 } })` | 5 фильмов |
| B4 | `db.movies.find({ year: { $gte: 1990, $lte: 2010 } })` | 6 фильмов |
| B5 | `db.movies.find({ title: { $regex: "матрица", $options: "i" } })` | 1 фильм (Матрица) |
| B6 | `db.movies.find({ genres: "фантастика", rating: { $gte: 8.7 } }, { _id: 0, title: 1, rating: 1 }).sort({ rating: -1 }).limit(2)` | Начало (8.8) и Интерстеллар (8.7) |
| B7 | `db.movies.find({ "director.country": "США" })` | 8 фильмов |
| C1 | `db.movies.updateOne({ title: "Матрица" }, { $inc: { rating: 0.1 } })` | modifiedCount: 1 (рейтинг стал 8.8) |
| C2 | `db.movies.updateMany({ year: { $lt: 2000 } }, { $push: { tags: "классика" } })` | matchedCount: 5, modifiedCount: 5 |
| C3 | `db.movies.updateMany({ views: { $lt: 1000000 } }, { $set: { available: false } })` | matchedCount: 3, modifiedCount: 2 |
| C4 | `db.movies.updateOne({ title: "Дюна" }, { $set: {...} }, { upsert: true })` | upsertedCount: 1 |
| D1 | `db.movies.countDocuments({ available: true })` | 8 фильмов |
| D2 | `db.movies.find({ available: true }, { _id: 0, title: 1 }).sort({ title: 1 })` | 8 названий по алфавиту |
| D3 | `db.movies.deleteMany({ rating: { $lt: 8.2 } })` | deletedCount: 1 (удален "Отель Гранд Будапешт") |

## C3: matchedCount и modifiedCount

`matchedCount` равен 3, потому что под фильтр (просмотры меньше 1 000 000) подошли три документа: «Крёстный отец» (980 000), «Криминальное чтиво» (870 000) и «Зелёная миля» (640 000). 
`modifiedCount` равен 2, потому что реально изменился только один документ — «Крёстный отец». У «Криминального чтива» и «Зелёной мили» поле `available` уже было `false`, поэтому база данных не стала перезаписывать эти документы (значение не изменилось).

## Индивидуальный вариант

**Задание 1:** `db.movies.updateMany({ views: { $gt: 2000000 } }, { $push: { tags: "топ" } })`. 
Тег "топ" получили 5 фильмов: Тёмный рыцарь, Интерстеллар, Матрица, Начало, Дюна.

**Задание 2:** `db.movies.find({ genres: { $all: ["драма", "фантастика"] } })`. 
Оператор `$all` нашел 1 фильм — «Интерстеллар», так как в его массиве жанров есть и драма, и фантастика.

**Бонус:** `db.movies.find({ tags: { $exists: false } })` вернул 1 фильм («Паразиты»), потому что после C2 и E1 поле `tags` появилось у 9 фильмов из 10.

## Выводы

В ходе практической работы я научилась подключаться к базе данных MongoDB, создавать коллекции, добавлять в них документы (insertMany, insertOne), искать нужные данные с помощью фильтров ($gte, $regex, $all), обновлять документы (updateMany, $inc, $push) и удалять их (deleteMany). Сложностей не возникло, так как структура запросов MongoDB очень похожа на обычный JSON. Особенно полезно было разобраться с разницей между matchedCount и modifiedCount.