---
n: 13
type: tut
slug: floorplan-videotour
title: Из плана квартиры — видеотур по дому
desc: Проход по дому из одного чертежа: Claude строит дом в Blender, ведёт камеру по линии, нейросеть делает фото комнат, Seedance 2.5 — видео. 5 промптов.
tool: Claude
tags: Blender, Seedream 5.5, Seedance 2.5, видео, недвижимость
date: 2026-12-02
source: reel
cover: floorplan.jpg
assets: floorplan
---

Проход по дому из одного чертежа: без съёмки, оператора и 3D-навыков. Claude собирает дом в Blender по плану, ведёт камеру по нарисованной линии, нейросеть превращает белые кадры в фото, а Seedance 2.5 делает из них видеотур.

## Что нужно

| | |
|---|---|
| **Claude, подключённый к Blender** | для шагов 1–2 |
| **Seedream 5.5** | или другая модель для фото, шаги 3–4 |
| **Seedance 2.5** | через Higgsfield, Magnific, fal или Replicate, шаг 5 |
| **План квартиры** | картинкой или PDF |

## Шаг 1. План → 3D-дом в Blender

Прикрепи к сообщению план квартиры и отправь промпт. Claude соберёт дом в Blender по чертежу: стены, проёмы и мебель там же, где на плане. В ответ пришлёт белую модель сверху, без крыши.

Нужно: Claude, подключённый к Blender.

**Пример:** слева план, справа белая модель, которую вернул Claude.

<figure class="pair"><img src="01-plan.jpg" alt="План квартиры" loading="lazy"><img src="01-model.jpg" alt="Белая модель дома в Blender" loading="lazy"></figure>

<video src="build.mp4" controls muted playsinline preload="metadata"></video>

```prompt
Rebuild this house in Blender from the attached floor plan and send me a preview from above.
```

## Шаг 2. Линия на плане → движение камеры

Нарисуй на плане одну линию: откуда начинается проход и где заканчивается. Прикрепи план с линией и отправь промпт. Claude превратит линию в движение камеры: высота глаз 1,5 м, широкий объектив 21 мм, в каждой комнате камера замедляется.

Это черновое видео из Blender потом станет «скелетом» для нейросети: она повторит его движение.

**Пример:** план с линией (в этом доме маршрут 9,7 м) и 12-секундный проход камеры в Blender.

<figure class="pair"><img src="02-line.jpg" alt="План с линией маршрута камеры" loading="lazy"><video src="move.mp4" controls muted playsinline preload="metadata"></video></figure>

```prompt
Animate a camera along this line at about 1.5 m eye height, 21 mm lens, slowing down in every room, and send me the preview.
```

## Шаг 3. Белый кадр → фото первой комнаты

Возьми первый кадр из прохода камеры в Blender и прикрепи его. Промпт превращает белый 3D-кадр в фотографию настоящего жилого дома: камера, стены, окна и мебель остаются на своих местах, а нейросеть добавляет материалы, свет, картины и вид за окном.

Главное: материалы и свет (зелёный мрамор, тёмный орех, латунь, сумерки с тёплыми лампами) пиши одинаково во всех промптах слово в слово. Так все комнаты выглядят одним домом.

В гайде фото делали в Seedream 5.5.

**Пример:** белый кадр из Blender → готовое фото первой комнаты.

<figure class="pair"><img src="03-white.jpg" alt="Белый кадр из Blender" loading="lazy"><img src="03-photo.jpg" alt="Готовое фото первой комнаты" loading="lazy"></figure>

```prompt
Turn the attached white 3D line render into a real photograph of a real, built and lived-in house. The render is the exact blueprint: keep the same camera position, lens, perspective and framing, the same walls, ceiling height, door openings and window frames, and every piece of furniture in exactly the same place, size and shape. Do not add, remove or move walls, windows, doors or furniture, and do not invent extra rooms. Dress the architecture richly instead: no wall is left blank or flat, every wall carries the finishes, art, lights and objects described below. Replace the flat tan band outside the windows with a real landscape. View from the entry hall through a wide cased opening into the great room and the dining area with a long table, chairs and two pendant lamps in front of floor-to-ceiling windows. Interior style: noir modern luxury. Fluted smoked-walnut wall panels, a book-matched dark green marble feature wall, deep charcoal plaster, honed black marble counters and kitchen island, brushed brass details, dark polished microcement floor, cognac leather seats, black window frames. Art and objects: a large moody abstract oil painting under a brass picture light, sculptural alabaster wall sconces glowing amber, a bronze sculpture on a plinth, smoked-glass vases. Light: deep blue dusk outside, pools of warm light from pendants, sconces and hidden LED coves, strong contrast and reflections on the floor. Outside: a mountain silhouette at twilight. Cinematic editorial interior photograph in the spirit of Architectural Digest and Kinfolk: layered light, depth, atmosphere, rich contrast and colour. Shot on a full-frame camera with a 21 mm lens at 1.5 m eye height, straight verticals, true-to-life exposure, real material texture with natural imperfections, real shadows and reflections, subtle film grain. It must look like a photo of an existing home, not a 3D render, not CGI, not an illustration. No people, no text, no watermark.
```

## Шаг 4. Белый кадр → фото последней комнаты

То же самое для последнего кадра прохода (здесь это кухня). Прикрепи последний кадр из Blender и первое готовое фото: второе изображение нужно, чтобы нейросеть повторила его материалы, цвета и свет, но не композицию.

Текст про материалы и свет тот же, что в промпте 3, слово в слово.

**Пример:** белый кадр кухни → готовое фото кухни.

<figure class="pair"><img src="04-white.jpg" alt="Белый кадр кухни" loading="lazy"><img src="04-photo.jpg" alt="Готовое фото кухни" loading="lazy"></figure>

```prompt
Turn the attached white 3D line render into a real photograph of a real, built and lived-in house. The render is the exact blueprint: keep the same camera position, lens, perspective and framing, the same walls, ceiling height, door openings and window frames, and every piece of furniture in exactly the same place, size and shape. Do not add, remove or move walls, windows, doors or furniture, and do not invent extra rooms. Dress the architecture richly instead: no wall is left blank or flat, every wall carries the finishes, art, lights and objects described below. Replace the flat tan band outside the windows with a real landscape. Kitchen: a large island with round stools in the foreground, a counter run with a sink under a wide window, more counters with a cooktop along the right wall, a tall fridge at the far right, two cone pendant lamps above. Interior style: noir modern luxury. Fluted smoked-walnut wall panels, a book-matched dark green marble feature wall, deep charcoal plaster, honed black marble counters and kitchen island, brushed brass details, dark polished microcement floor, cognac leather seats, black window frames. Art and objects: a large moody abstract oil painting under a brass picture light, sculptural alabaster wall sconces glowing amber, a bronze sculpture on a plinth, smoked-glass vases. Light: deep blue dusk outside, pools of warm light from pendants, sconces and hidden LED coves, strong contrast and reflections on the floor. Outside: a mountain silhouette at twilight. The second attached image is another photo of the same house: use it only to match materials, colours and light, not its composition. Cinematic editorial interior photograph in the spirit of Architectural Digest and Kinfolk: layered light, depth, atmosphere, rich contrast and colour. Shot on a full-frame camera with a 21 mm lens at 1.5 m eye height, straight verticals, true-to-life exposure, real material texture with natural imperfections, real shadows and reflections, subtle film grain. It must look like a photo of an existing home, not a 3D render, not CGI, not an illustration. No people, no text, no watermark.
```

## Шаг 5. Видеотур в Seedance 2.5

Последний шаг. Попроси Claude сгенерировать видео в Seedance 2.5 через подключённый сервис (Higgsfield, Magnific, fal, Replicate и другие). Видео из Blender задаёт движение камеры, первое фото — начальный кадр, последнее фото — конечный. Нейросеть не придумывает комнаты, а идёт по готовому маршруту.

Ниже две версии: короткая для Claude и полный промпт для самого видео, если генерируешь вручную.

**Пример:** черновой проход из Blender и готовый видеотур — то же движение, но уже настоящий дом.

<video src="walk.mp4" controls muted playsinline preload="metadata"></video>

```prompt
Use Higgsfield MCP to generate the finished walkthrough with Seedance 2.5. Use the Blender camera move as the driving video, the first room still as the start frame and the last room still as the end frame. Follow the camera path and keep the layout, materials and lighting consistent.
```

Полный промпт для самого видео, если генерируешь вручную: видео из Blender — reference, первое фото — start frame, последнее — end frame.

```prompt
Photorealistic continuous first-person walkthrough filmed inside a real house, one unbroken shot. The reference video is only a camera-motion guide: copy its camera path, speed and every turn exactly, but never show its white or grey 3D model look. Every frame, from the very first one, is real footage that looks exactly like the first image; the room geometry, walls, openings, windows and furniture positions stay as in the guide. Start exactly on the first image and end exactly on the last image. Smooth gimbal glide at 1.5 m eye height, 21 mm lens, level horizon; the camera slows down as it enters the last room and settles. Interior style: noir modern luxury. Fluted smoked-walnut wall panels, a book-matched dark green marble feature wall, deep charcoal plaster, honed black marble counters and kitchen island, brushed brass details, dark polished microcement floor, cognac leather seats, black window frames. Art and objects: a large moody abstract oil painting under a brass picture light, sculptural alabaster wall sconces glowing amber, a bronze sculpture on a plinth, smoked-glass vases. Light: deep blue dusk outside, pools of warm light from pendants, sconces and hidden LED coves, strong contrast and reflections on the floor. Outside: a mountain silhouette at twilight. Real camera footage with natural light, true-to-life materials and reflections, not CGI. Static interior: nothing moves except the camera, no people, no morphing walls, no new doors or furniture appearing, no cuts, no text.
```

> Идея и материалы примера: Gui Paulino (@guipaulinooo) × Higgsfield.
