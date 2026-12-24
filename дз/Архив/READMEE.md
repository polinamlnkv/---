# ДЗ: QueueUp — функции + 3D (Мельникова Полина, ИУ5-54Б)

## Мой вариант
| Задание | Почему | Функция |
|---|---|---|
| 2.8 (2 ур.) | фамилия на «М» | `sumUniqueRatings` |
| 1.8, 1.3 (1 ур.) | имя на «П» | `getAverageRating`, `sumOfSquaresRatings` |
| 3.4 (3 ур.) | группа ИУ5-54Б → №4 | `sortRequestDescription` |

## Как запустить
1. Папка `queueup-hw/`, в ней `detail.html`, `queueup-hw.js`, `detail3d.js`, `models/`.
2. (Желательно) скачай геймпад .glb с https://poly.pizza (фильтр GLB), положи как `models/gamepad.glb`.
   Без файла рисуется запасной геймпад из фигур.
3. Сервер (двойной клик не работает — модули и модели блокируются):
   `cd queueup-hw && python3 -m http.server 5500`
   или Live Server в VS Code.
4. Открой http://localhost:5500/detail.html (нужен интернет — Three.js с unpkg).

## Как встроить в свою ЛР3
- Скопируй `queueup-hw.js` и `detail3d.js`, замени `requests` на свои данные.
- На странице «Подробнее» добавь `importmap` из `detail.html`, контейнер `<div id="viewer">` рядом с картинкой и `<script type="module">`.
- Скрипты должны быть `type="module"`.

## Как показывать
1. Открыть «Подробнее», показать картинку и рядом 3D-модель, повращать мышью, зум колесом.
2. Показать блок статистики и в коде `getRequestStats`, где вызываются все функции.
3. Объяснить каждую функцию (ниже), указать на пункты: цикл с постусловием (`buildLobby`), строка (`gameTitle`, `description`), объект (`request`), коллекции (массив `ratings`, `Map`, `Set`).
4. Объяснить Three.js: Scene, Camera, Renderer, свет, GLTFLoader, OrbitControls, animate.

## Что говорить про функции
- **sumUniqueRatings (2.8):** Map считает, сколько раз встретился каждый рейтинг; суммируем те, что один раз. [1500,1800,1500] → 1800. Сложность O(n).
- **getAverageRating (1.8):** reduce суммирует, делим на длину; пустой массив → 0.
- **sumOfSquaresRatings (1.3):** в цикле прибавляем rating².
- **sortRequestDescription (3.4):** lowerCase → split по пробелам → буквы каждого слова сортируем → слова сортируем → первую букву делаем заглавной. localeCompare('ru') для русского алфавита.
- **buildLobby (do…while):** берём игрока из очереди и добавляем в Set, пока сумма рейтингов < цели, лобби < 5 и очередь не пуста. Цикл идёт минимум 1 раз (поэтому есть проверка на пустую очередь до него); это не цикл по счётчику.

## Что говорить про Three.js
- **Scene** — контейнер для объектов и света.
- **PerspectiveCamera** — глаз наблюдателя (угол, пропорции, дальность).
- **WebGLRenderer** — рисует сцену в canvas на видеокарте.
- **Light** — без света модель чёрная (ambient + directional).
- **GLTFLoader** — асинхронно загружает .glb; модель потом кладём в сцену.
- **OrbitControls** — вращение/зум мышью вокруг target.
- **animate + requestAnimationFrame** — каждый кадр обновляем controls и рендерим.
- **importmap** — позволяет писать `import ... from 'three'` без сборщика.
