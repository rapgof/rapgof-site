---
n: 20
type: guide
slug: muse-video-ugc
title: "Живое видео из одного промпта: Muse Video 2"
desc: Как написать промпт, после которого ролик выглядит снятым с рук. Пять блоков, три готовых шаблона для интервью, UGC и кино, фразы для реализма и таблица ошибок.
tool: Meta Muse Video 2
tags: видео, UGC, реализм, промпты, Muse Video 2
date: 2026-12-24
source: reel
reel: https://www.instagram.com/reel/DhVYdBaiUng/
cover: muse-video-ugc.jpg
---

Обычно ИИ-видео выдают позы, лишняя музыка и камера, которая заранее знает, что сейчас случится. Всё это убирается текстом промпта. Ниже порядок, по которому собраны ролики из рилса, и шаблоны, куда остаётся вписать свою сцену.

## Что умеет Muse Video 2

- Ролик от 4 до 30 секунд в 720p, вместе с речью, губами и звуком места.
- Форматы 9:16, 16:9, 1:1, 4:3, 3:4 и 21:9. Для рилса бери 9:16.
- Можно приложить до 20 картинок (герой, товар, место) и до 5 аудио, чтобы держать один голос.
- На fal.ai до 1 января скидка 50 %: $0,04 за секунду, 30 секунд выходят в $1,20. Потом обычная цена, $0,08 за секунду и $2,40 за 30 секунд.

## Промпт из пяти блоков

1. **Жанр.** Первая строка говорит, что это за съёмка: документалка со стороны, случайная запись или кино. Тут же кто в кадре и почему камера включена.
2. **Вид и несовершенства.** Свет, три конкретных цвета или материала, кожа без ретуши, ношеная одежда. И одна ошибка оператора, например неудачный зум.
3. **Звук.** Три-четыре звука этого места. Каждая реплика звучит один раз, без музыки и диктора.
4. **Пять отрезков с таймкодами.** На 30 секунд пять отрезков по 4–8 секунд. В каждом одно действие и одна реплика, говорящий назван по имени.
5. **Концовка.** Герой продолжает своё дело, когда запись обрывается. В конце запрет на титры, логотипы и интерфейс камеры.

Реплик на 30 секунд хватает примерно на 60 слов. Если написать больше, не останется места для пауз и реакций.

## Шаблон 1. Интервью на улице

Замени место, героя и реплики. Реплики можно писать на другом языке, тогда поменяй и строку про язык.

```prompt
Candid documentary footage of an ordinary moment, nothing staged. A local volunteer records a short interview at a Saturday flea market. Marko, 34, unshaven, paint on his fingers, green work jacket, is wrapping a lamp in newspaper. The interviewer stays off camera. Handheld, one zoom that lands slightly off. Natural English.

Grey morning light, a yellow plastic crate, worn green cotton. Unretouched skin, messy hair, clothes that have been worn. People keep moving in the background. The framing follows people a little late. Nobody poses.

Live sound only: crumpling paper, footsteps on gravel, a van door. Two distinct natural voices, accurate lip sync, no music, no narration. Each quoted line is spoken once, in order, with breaths and small hesitations.

0-6s: Marko is still tearing tape with his teeth when the interviewer asks, "So how long have you been selling lamps here?"
6-12s: He looks at the lamp. Marko says, "Uh, a while. Wait. You think this is my stall?"
12-18s: The camera dips for a second. The interviewer says, "You're wrapping it. I thought you were the owner."
18-24s: Marko tries not to laugh. He says, "I bought it. The owner went to get coffee an hour ago."
24-30s: The interviewer laughs and asks, "So who's selling?" Marko shrugs and goes back to wrapping.

He keeps wrapping as the recording stops. Normal speed. No titles, subtitles, logos or camera interface.
```

## Шаблон 2. UGC с товаром, вертикально

Приложи фото героя как @Image1 и фото товара как @Image2, формат 9:16, длина 15 секунд. Герой держит телефон сам, поэтому каждое движение руки двигает кадр.

```prompt
Found footage, already in progress as the clip starts. Vertical front-camera phone video held at arm's length. The person from @Image1 is packing a bag in a small hallway and records a quick reply to a friend. The backpack from @Image2 is on the chair. The top of the head is slightly cut off. Natural English.

Weak daylight from a side window, scuffed white door, navy wool sweater. Real skin, slightly tired eyes. The person keeps packing while talking. One continuous shot at normal speed. The camera lags behind the movement.

Live sound: a zipper, keys on wood, a neighbour's door. One natural voice, accurate lip sync. Each quoted line is spoken once, in order, uneven pace. No music, no voiceover.

0-5s: The phone tilts toward the backpack. "You asked which one I took. This one."
5-11s: A hand pushes a laptop in and pulls the zipper. "The laptop fits, and the charger goes on the side."
11-15s: A glance at the screen, a shrug. "Okay, I'm late. Bye."

The phone keeps moving as the recording ends. No captions, graphics, logos or recording interface.
```

## Шаблон 3. Сцена из кино

Тут нужны склейки, поэтому каждый отрезок начинается с новой точки камеры. Формат 21:9.

```prompt
A 30-second scene from a live-action feature film. Quiet family drama, 24 fps, natural skin, real physical motion. Color palette: rust, cream, deep green.

A closed roadside diner at dusk. Nina, 58, grey hair tied back, brown apron. Her son Tom, 30, denim jacket, a set of keys in his hand. Low warm light through dusty blinds, soft handheld camera. Restrained acting, no big gestures.

Start talking immediately. Clear natural English, two distinct voices, precise lip sync, each quoted line spoken once and in order. Same actors, clothes, voices and place in all five shots. Cut on reactions. Quiet background: a fridge hum, rain on a tin roof, a passing truck.

0-6s: Wide shot from behind the counter. Tom says, "The buyer is coming at eight. You should sit down."
6-12s: Cut to a close-up of Nina wiping a clean table. Nina says, "I will. This one is sticky."
12-18s: Cut to Tom, half in shadow. Tom says, "Mum, you've wiped it four times."
18-25s: Cut to her hand stopping on the table. Nina says, "Your father carved something here. I keep looking for it."
25-30s: Cut to a wide shot. Tom puts the keys down and picks up a cloth. Nobody speaks.

Hold the last three seconds without words, only the rain. No subtitles, captions, text, logos or narration.
```

## Что вписать, если что-то пошло не так

| Проблема | Что добавить в промпт |
|---|---|
| Реплики повторяются | `Each quoted line is spoken once, in order. No repeated dialogue.` |
| Появилась музыка | `No music, no voiceover.` |
| Герой позирует | Дай ему дело в руки и добавь `Nobody poses.` |
| Кожа как пластик | `Unretouched skin, visible pores, messy hair.` |
| Камера как у робота | `The camera lags behind the movement. One zoom that lands slightly off.` |
| Вылезли титры | `No captions, graphics, logos or recording interface.` |
| Герои меняются на склейках | `Same actors, clothes, voices and place in all shots.` |
| Конец обрывается | `Hold the last three seconds without words.` |

## Перед публикацией

Поставь на ролик метку ИИ. Если это реклама, не выдавай сгенерированного героя за настоящего покупателя, а про товар пиши только правду: модель скажет всё, что ты впишешь в кавычки.

Метод и ролики в рилсе взяты из гайда fal.ai, автор Gökay Aydoğan (gokaygokay). Там же [семь исходных промптов целиком](https://fal.ai/learn/tools/meta-muse-video-2-ugc-realism-prompting-guide). Шаблоны на этой странице написаны заново по той же схеме, на своих генерациях я их ещё не прогонял.
