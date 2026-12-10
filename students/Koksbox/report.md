# Отчёт по практической работе MongoDB

**ФИО:** Валиев Эдгар Альбертович  
**Группа:** 9/4-РПО-23/1
**Вариант:** 4

## Таблица «пункт → команда → результат»

| Пункт | Команда (кратко) | Результат |
|---|---|---|
| A1 | `insertMany` 7 фильмов | ok |
| A2 | `insertOne` ×3 | ok |
| A3 | `countDocuments()` | 10 |
| B1 | `find({genres:"фантастика"})` | 3 |
| B2 | `find({rating:{$gte:8.8}})` | 5 |
| B3 | `find({durationMin:{$lt:150}})` | 5 |
| B4 | `find({year:{$gte:1990,$lte:2010}})` | 6 |
| B5 | `find({title:{$regex:"матрица",$options:"i"}})` | 1 |
| B6 | `find(...).sort({rating:-1}).limit(2)` | Интерстеллар 8.7, Начало 8.8 |
| B7 | `find({"director.country":"США"})` | 8 |
| C1 | `updateOne($inc rating 0.1)` | Матрица → 8.8 |
| C2 | `updateMany($push tags "классика")` | 5 документов |
| C3 | `updateMany($set available:false)` | matched 4, modified 2 |
| C4 | `updateOne(..., {upsert:true})` | Дюна создана |
| D1 | `countDocuments({available:true})` | 7 |
| D2 | `find(...).sort({title:1})` | список по алфавиту |
| D3 | `deleteMany({rating:{$lt:8.2}})` | 1 (Отель Гранд Будапешт) |
| E1 | `replaceOne` Паразиты | awards:4, rating:8.6 |
| E2 | `find({"director.country":{$ne:"США"}})` | Тёмный рыцарь, Паразиты |
| Бонус | `find({tags:{$exists:false}})` | фильмы без тега |

## Объяснение C3

`matchedCount` — сколько документов совпало с фильтром `views < 1000000` (4 шт.).  
`modifiedCount` — сколько реально изменилось (2 шт.: Шоушенк и Зелёная миля, у остальных `available` уже был `false`).  
Разница возникает, когда фильтр находит документ, но новое значение совпадает со старым — Mongo не считает это изменением.

## Бонус: почему после C2 документов без `tags` стало меньше

`$push` создаёт массив `tags`, если поля не было. Поэтому 5 фильмов до 2000 года получили поле `tags` (со значением `["классика"]`),
и запрос `{tags:{$exists:false}}` перестал их находить — их «безтеговое» количество уменьшилось.

## Выводы

Научился делать CRUD в mongosh, строить запросы по вложенным полям и массивам, использовать `$inc`, `$push`, `$mul`, `upsert`, `replaceOne`, `$exists`, 
`$ne`. Понял разницу между `matchedCount` и `modifiedCount` и когда нужен `replaceOne` вместо `updateOne`.