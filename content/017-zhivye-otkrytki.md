---
n: 17
type: guide
slug: zhivye-otkrytki
title: "Новогодние открытки, которые оживают"
desc: Шесть новогодних миниатюр с московскими сюжетами, как фото игрушечного макета, и каждая оживает. Картинка в GPT 2.6, видео в HappyWan. 12 промптов, шаблон для своей сцены и что проверить, чтобы не тратить кредиты зря.
tool: Magnific
tags: видео, открытки, промпты
date: 2026-12-12
publish_at: 2026-12-12T14:00:00+01:00
source: carousel
cover: zhivye-otkrytki.jpg
pdf: zhivye-otkrytki-guide.pdf
---

Дед Мороз прячется от бунта снеговиков, тройка уходит от погони по Садовому, ёлки разбегаются с базара. Каждая сцена выглядит как фото игрушечной железной дороги, а потом оживает. Делается в два шага: сначала картинка, потом видео из неё.

## Как сделать

1. Открой генератор картинок в Magnific, модель **GPT 2.6**, вариант Sunburst, качество Medium, размер 1792 × 2240 (это 4:5 в 2K).
2. Вставь промпт картинки из PDF. Проверь, что фигурки маленькие и похожи на крашеный пластик.
3. Открой генератор видео, модель **HappyWan**, 10 секунд, 1080p, звук включён.
4. Загрузи картинку как первый кадр и вставь промпт видео.
5. Надпись на открытку поставь в редакторе: в нейросети буквы плывут.

Картинка стоит 135 кредитов, видео 2 800. Не нравится картинка — перегенерируй её до видео.

## Шаблон для своей сцены

Замени текст в квадратных скобках. Событие должно быть одно: чем их больше, тем чаще модель что-то пропускает.

```prompt
Use the image as the starting frame: a miniature 1:87 scale-model scene of [place].

[Calm action] for two seconds. Then [one unexpected event]. By the end [final situation].

ANIMATION STYLE: authentic stop-motion animation at 8 FPS, slightly jerky frame-by-frame motion, believable physical interactions, subtle dark comedy. All figures are tiny hand-painted plastic scale-model figurines and stay exactly the same small size relative to the buildings and cars for the whole shot; nobody grows, nobody comes close to the camera. Preserve the scene layout, the lighting and the narrow band of sharp focus with blurred foreground and background.

CAMERA: static locked camera at the original viewpoint. One continuous shot, no cuts, no zoom, no camera movement, no added text.

SOUND: [what we hear]. No music, no speech.
```

## Пример: погоня на Садовом

```prompt
Use the image as the starting frame: a miniature 1:87 scale-model Moscow avenue in winter, Ded Moroz in a troika sleigh chased by police cars.

Ded Moroz races along the avenue in his sleigh pulled by three galloping horses, cracking his whip; the police cars follow right behind with flashing red and blue lights; the pedestrians on the sidewalks turn their heads. After three seconds the horses speed up, the sleigh lifts off the road and rises into the air above the garlands, leaving a trail of sparkling snow dust, and flies away towards the skyscraper in the background. The police cars brake hard and skid sideways on the wet asphalt, stopping in a row. A tiny helicopter appears above the rooftops and follows the flying sleigh.

ANIMATION STYLE: authentic stop-motion animation at 8 FPS, slightly jerky frame-by-frame motion, believable physical interactions, subtle dark comedy. All figures, horses and vehicles are tiny hand-painted plastic and die-cast scale models and stay the same small size relative to the buildings for the whole shot; nothing grows, nothing comes close to the camera. Preserve the scene layout, the soft winter daylight and the narrow band of sharp focus with blurred foreground and background.

CAMERA: static locked camera at the original viewpoint. One continuous shot, no cuts, no zoom, no camera movement, no added text.

SOUND: galloping hooves, sleigh bells, police sirens, then a rising whoosh as the sleigh takes off, tyres screeching on wet asphalt, a distant helicopter. No music, no speech.
```

## Что внутри PDF

1. **Как это делается:** настройки GPT 2.6 и HappyWan, цены, слова, которые держат стиль макета.
2. **Шесть сцен:** терем, двор у панельки, супермаркет 31 декабря, ёлочный базар, погоня на Садовом, пробка на Крымском мосту.
3. **12 промптов:** к каждой сцене промпт картинки и промпт видео.
4. **Своя сцена:** шаблон и что проверить в картинке и в видео.

Идея стиля: гайд Magnific «Holiday Cards with Gemini Nano Banana 3». Сюжеты, картинки и видео наши.
