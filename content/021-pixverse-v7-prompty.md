---
n: 21
type: pack
slug: pixverse-v7-prompty
title: "PixVerse V7: 5 видео и промпты к ним"
desc: Пять роликов новой PixVerse V7 из рилса и промпт-шаблон к каждому. Один дубль со скейтом, 3D-экшен, продажа на французском, урок на корейском и замена товара в готовом видео.
tool: PixVerse V7
tags: видео, промпты, PixVerse
date: 2027-01-03
publish_at: 2027-01-03T16:00:00Z
source: reel
cover: pixverse-v7.jpg
---

PixVerse V7 вышла 15 декабря 2026 года. Она делает видео от 3 до 60 секунд (60 секунд пока в бете) сразу со звуком: речь, музыку и шумы. Внутри промпта можно расписать, что происходит на каждой секунде. Ниже пять роликов из рилса и промпт к каждому.

Важно: это официальные примеры PixVerse, и промпты взяты из их гайда. Сами PixVerse пишут, что промпт — сжатая версия брифа, по которому сделан ролик, а не точная копия. Поэтому результат будет похожим, но не таким же. Это шаблон, в котором ты меняешь героя, место и действия под себя.

## Как устроен хороший промпт V7

Гайд PixVerse советует собирать промпт в таком порядке:

1. **Формат:** длина, соотношение сторон, стиль и сама идея одной фразой.
2. **Герой и референсы:** кто в кадре и какая картинка за что отвечает (@image1, @image2).
3. **Тайминг:** что происходит на каждом отрезке, например «0–3 s: …». Отрезки в сумме дают длину ролика.
4. **Камера:** как она движется. Если нужен один дубль, опиши путь камеры, а не отдельные кадры.
5. **Звук и запреты:** какие звуки нужны и чего в кадре быть не должно.

Промпты пиши на английском, как в примерах.

## 1. Один дубль: скейтер в Нью-Йорке

Камера без единой склейки едет за героем: старт, кикфлип, перила, лестница. В рилсе показан кадр 9:16 из этого горизонтального ролика.

<video src="https://media.pixverse.ai/asset/media/camera-skateboard.mp4" controls playsinline preload="metadata" style="width:100%;aspect-ratio:16/9;border-radius:16px;background:#111"></video>

```prompt
Create a 30-second, 16:9 photoreal street film in exactly one uninterrupted camera take. Use @image2 as the rider's identity and outfit reference and @image1 as the skateboard reference. Keep face, hair, clothes, board shape, and board graphics consistent. The rider moves continuously forward from a record-store doorway through a connected New York street route.

0–3 s: Start low outside the doorway. Follow the rider as he sets the board down and pushes off.
3–7 s: Track from the front-side at full-body distance while he prepares, performs, and lands a kickflip over a shallow gutter.
7–11 s: Move along the open side of a low ledge as he approaches, grinds, and rolls away. Keep board and contact point visible.
11–15 s: Follow beside a short stair set as he jumps and lands on the lower street.
15–30 s: Continue through bank turns and one final obstacle, then settle into a clear moving end frame.

The camera may rise, lower, arc, and change side only along a physically possible route. It cannot pass through walls, the rider, or the board. No hidden cuts, full-frame blackout transitions, floating wheels, or slow-motion shortcuts. Keep natural wheel, landing, and street sounds tied to the visible action.
```

Что поменять: @image1 и @image2 — твои картинки доски и героя, город и трюки — в отрезках по секундам.

## 2. 3D-экшен с красным зонтом

Красный зонт держит весь ролик: он и главный предмет, и переход между сценами. В рилсе тоже показан кадр 9:16 из горизонтального ролика.

<video src="https://media.pixverse.ai/asset/media/style-wuxia.mp4" controls playsinline preload="metadata" style="width:100%;aspect-ratio:16/9;border-radius:16px;background:#111"></video>

```prompt
Create a 15-second, 16:9 3D wuxia game-cinematic short using @image1 for the heroine's outfit, red oil-paper umbrella, forest materials, and lighting. Keep one black-haired adult heroine, her worn dark-russet clothing, and the same red umbrella throughout. Show her sprint through autumn woods, leap from a branch, open the umbrella midair, clear stone steps, slide into a low landing, and arrive beside a temple pond.

Every move needs preparation, force, inertia, and a visible landing. Cut on musical strong beats; let action connect across softer beats. Combine brief close views of the hand, umbrella ribs, feet, and leaves with low tracking and wider shots that preserve spatial context. Use foreground branches and umbrella movement for motivated transitions. Motion blur should follow fast movement, while key poses remain readable. No long slow motion, random flashes, captions, logos, or watermarks.
```

Что поменять: @image1 — референс героя, а зонт можно заменить на любой предмет, который проходит через весь ролик.

## 3. Продажа на французском

Ведущая говорит по-французски, и губы попадают в слова. Каждой фразе соответствует своё действие: надела шарф, показала вязку.

<video src="https://media.pixverse.ai/asset/media/audio-french.mp4" controls playsinline preload="metadata" style="width:100%;max-width:360px;aspect-ratio:9/16;border-radius:16px;background:#111"></video>

```prompt
An adult French presenter stands at a bright home display table. She gently drapes a burgundy knitted scarf over her shoulders, then brings the knit texture closer to the camera. Facing the camera, she says in natural French: “Cette écharpe est douce et facile à assortir. Vous pouvez la porter autour du cou ou simplement sur les épaules. Regardez la maille : elle apporte une jolie texture à une tenue toute simple.” Her gestures are unhurried and her lip movement follows the spoken words. Keep the scarf's color and knit pattern consistent. Use quiet room ambience and no subtitles or added claims.
```

Что поменять: товар, язык и текст в кавычках. Текст должен быть коротким, и к каждой фразе нужно своё действие.

## 4. Урок на корейском

Бариста объясняет по-корейски, а руки делают ровно то, о чём она говорит: льёт воду, ждёт, снова льёт кругами.

<video src="https://media.pixverse.ai/asset/media/audio-korean.mp4" controls playsinline preload="metadata" style="width:100%;max-width:360px;aspect-ratio:9/16;border-radius:16px;background:#111"></video>

```prompt
An adult Korean barista stands behind a wooden café counter with a white dripper containing a paper filter and a transparent glass server. In natural Korean she says: “물을 한꺼번에 붓지 말고, 가운데부터 천천히 부어 주세요. 커피가 충분히 젖으면 잠깐 기다립니다. 그다음 작은 원을 그리며 물을 더해 보세요.” She lifts a gooseneck kettle and pours slowly from the center, pauses as the grounds bloom, then continues in small circles. Keep both her face and hands visible. Match lip movement and pour timing to the instruction. Use café ambience without distracting music or captions.
```

Что поменять: тему урока и реплику. Пиши так, чтобы каждое предложение можно было показать руками.

## 5. Замена товара в готовом видео

Берёшь готовый ролик и меняешь в нём один предмет, а человек, свет и звук остаются прежними. Сначала исходник, потом результат.

<video src="https://media.pixverse.ai/asset/media/replace-product-source.mp4" controls playsinline preload="metadata" style="width:100%;max-width:360px;aspect-ratio:9/16;border-radius:16px;background:#111"></video>

<video src="https://media.pixverse.ai/asset/media/replace-product-result.mp4" controls playsinline preload="metadata" style="width:100%;max-width:360px;aspect-ratio:9/16;border-radius:16px;background:#111"></video>

```prompt
Use @video1 as the source. Preserve the same person, face, clothing, actions, camera, room, lighting, pacing, original speech, and sound as closely as possible. Replace every slipper shown or worn with the exact pair from @image1: pale blush-pink curly sherpa texture, open toe, broad plush upper strap, matching pink plush footbed, light sole, and the tan oval insole label shown in the product reference. Keep shape, color, texture, and proportions consistent when the slippers are held, worn, or shown close up. The person interacts naturally with the replacement pair. No new captions, subtitles, or on-screen text.
```

Что поменять: @video1 — твой ролик (права на него должны быть твои), @image1 — фото нового товара. Опиши товар подробно: форму, цвет, фактуру.

Ролики и промпты: PixVerse, гайд «PixVerse V7 Prompt Guide» от 13.12.2026 (pixverse.ai/en/blog/pixverse-v7-prompt-guide).
