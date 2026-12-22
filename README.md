# КТ#2. Express REST API

## Задание

Разработать REST API для управления каталогом товаров. API должно поддерживать полный CRUD, валидацию входных данных через, логирование запросов и загрузку изображений товаров.

### Маршруты

Метод | URL | Описание 
--- | --- | ---
`GET` | `/api/products` | Список товаров с фильтрацией и пагинацией
`GET` | `/api/products/:id` | Один товар
`POST` | `/api/products` | Создать товар
`PUT` | `/api/products/:id` | Заменить товар полностью
`PATCH` | `/api/products/:id` | Обновить частично
`DELETE` | `/api/products/:id` | Удалить товар
`POST` | `/api/products/:id/image` | Загрузить изображение товара

### Поля товара

Поле | Тип | Ограничения
--- | --- | ---
`id` | `number` | Генерируется автоматически
`name` | `string` | Обязательное, 2–100 символов
`price` | `number` | Обязательное, больше 0
`category` | `string` | Обязательное, одно из: *electronics*, *clothing*, *food*, *other*
`stock` | `number` | Целое, минимум 0, по умолчанию 0
`description` | `string` | Опциональное, максимум 500 символов
`imageUrl` | `string` | Опциональное, заполняется при загрузке
`createdAt` | `string` | Генерируется автоматически

## Критерии оценивания

**Максимум 20 баллов**

### Роутинг и базовый CRUD (10 баллов)

Точка | Критерий | Баллы
--- | --- | ---
| **Чтение** |
`GET /api/products` | Отдаёт `JSON` со списком товаров в поле `data` | **2**
`GET /api/products` | Query-параметр *category* фильтрует по категории  | **1**
`GET /api/products` | Query-параметры *minPrice* и *maxPrice* фильтруют по цене  | **1**
`GET /api/products` | Query-параметры *page* и *limit* (либо *limit* и *offset*) реализуют пагинацию  | **1**
`GET /api/products` | Ответ содержит дополнительные мета-поля *total*, *page*, *limit* (либо *total*, *offset*, *limit*) | **1**
| **Модификация** |
`POST /api/products` | Создать товар | **1**
`PUT /api/products/:id` | Заменить товар полностью | **1**
`PATCH /api/products/:id` | Обновить частично | **1**
`DELETE /api/products/:id` | Удалить товар | **1**

### Загрузка и просмотр статики (4 балла)

Критерий | Баллы
--- | ---
Работает загрузка файлов через `multer` | **2**
Работает отдача статики (загруженных файлов) через `express.static` | **1**
Разрешены только форматы *JPEG* и *PNG*, размер файла до 2 МБ | **1**

### Схемы и валидация (4 балла)

Критерий | Баллы
--- | ---
Описана `Zod`-схема для продукта | **1**
Описаны `Zod`-схемы для валидации тел запроса | **1**
Описаны `Zod`-схемы для обновления и создания продукта | **1**
Возвращает понятные и детальные ошибки | **1** 

### Middleware (3 балла)

Критерий | Баллы
--- | ---
Кастомный логгер выводит метод, URL, статус и время выполнения каждого запроса | **1**
Валидация через схемы завёрнута в кастомный middleware | **1**
Кастомный error-middleware перехватывает все необработанные ошибки | **1**

### Бонусные баллы и санкции

Критерий | Баллы
--- | ---
Ответы (и успешные, и с сообщениями об ошибках) имеют единую структуру | **+ 1 балл**
Проект полностью типизирован без единого `any` | **+ 2 балла**
Проект написан на `JS`, без типизации | **- 2 балла**

для коммита

PS C:\Users\r.protsak\Documents\fornode\node_kt2\ithub-backend-node-2> curl.exe -X POST "http://localhost:3000/api/products" `
>>   -H "Content-Type: application/json" `
>>   -d '{\"name\":\"Phone\",\"price\":999,\"category\":\"electronics\"}'                                                                                      
{"success":true,"data":{"id":1,"name":"Phone","price":999,"category":"electronics","stock":0,"createdAt":"2026-12-22T09:49:15.848Z"}}                          
PS C:\Users\r.protsak\Documents\fornode\node_kt2\ithub-backend-node-2> curl.exe "http://localhost:3000/api/products?category=electronics&minPrice=500&maxPrice=1500&page=1&limit=10"                                                                                                                                          
{"success":true,"data":[{"id":1,"name":"Phone","price":999,"category":"electronics","stock":0,"createdAt":"2026-12-22T09:49:15.848Z"}],"meta":{"total":1,"page":1,"limit":10}}
PS C:\Users\r.protsak\Documents\fornode\node_kt2\ithub-backend-node-2> curl.exe "http://localhost:3000/api/products/1"
{"success":true,"data":{"id":1,"name":"Phone","price":999,"category":"electronics","stock":0,"createdAt":"2026-12-22T09:49:15.848Z"}}
PS C:\Users\r.protsak\Documents\fornode\node_kt2\ithub-backend-node-2> curl.exe -X PATCH "http://localhost:3000/api/products/1" `
>>   -H "Content-Type: application/json" `
>>   -d '{\"price\":899}'
{"success":true,"data":{"id":1,"name":"Phone","price":899,"category":"electronics","stock":0,"createdAt":"2026-12-22T09:49:15.848Z"}}
PS C:\Users\r.protsak\Documents\fornode\node_kt2\ithub-backend-node-2> curl.exe -X PUT "http://localhost:3000/api/products/1" `
>>   -H "Content-Type: application/json" `
>>   -d '{\"name\":\"Phone2\",\"price\":799,\"category\":\"electronics\"}'
{"success":true,"data":{"id":1,"name":"Phone2","price":799,"category":"electronics","stock":0,"createdAt":"2026-12-22T09:49:15.848Z"}}
PS C:\Users\r.protsak\Documents\fornode\node_kt2\ithub-backend-node-2> # Слишком короткое имя + отрицательная цена + неверная категория
PS C:\Users\r.protsak\Documents\fornode\node_kt2\ithub-backend-node-2> curl.exe -X POST "http://localhost:3000/api/products" `
>>   -H "Content-Type: application/json" `
>>   -d '{\"name\":\"A\",\"price\":-10,\"category\":\"unknown\"}'
{"success":false,"error":{"message":"Validation failed","details":[{"path":"name","message":"Слишком маленькое значение: ожидалось, что string будет иметь >=2 символа"},{"path":"price","message":"Слишком маленькое значение: ожидалось, что number будет >0"},{"path":"category","message":"Неверный вариант: ожидалось одно из \"electronics\"|\"clothing\"|\"food\"|\"other\""}]}}
PS C:\Users\r.protsak\Documents\fornode\node_kt2\ithub-backend-node-2> curl.exe "http://localhost:3000/api/products/999"
{"success":false,"error":{"message":"Product not found"}}
PS C:\Users\r.protsak\Documents\fornode\node_kt2\ithub-backend-node-2> curl.exe -X POST "http://localhost:3000/api/products/1/image" -F "image=@C:\path\to\pic.png"
curl: (26) Failed to open/read local data from file/application
PS C:\Users\r.protsak\Documents\fornode\node_kt2\ithub-backend-node-2> [IO.File]::WriteAllBytes("$PWD\test.png", [Convert]::FromBase64String("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII="))
PS C:\Users\r.protsak\Documents\fornode\node_kt2\ithub-backend-node-2> curl.exe -X POST "http://localhost:3000/api/products/1/image" -F "image=@test.png"
{"success":true,"data":{"id":1,"name":"Phone2","price":799,"category":"electronics","stock":0,"createdAt":"2026-12-22T09:49:15.848Z","imageUrl":"/assets/1797933057898.png"}}
PS C:\Users\r.protsak\Documents\fornode\node_kt2\ithub-backend-node-2> curl.exe -X DELETE "http://localhost:3000/api/products/1"
PS C:\Users\r.protsak\Documents\fornode\node_kt2\ithub-backend-node-2> результаты тестов
