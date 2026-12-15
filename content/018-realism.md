---
n: 18
type: guide
slug: realism
title: "Формула реализма: кожа, которую не отличить от фото"
desc: Мастер-промпт для макро-кожи в Nano Banana 3, шесть готовых кадров с порами, пушком и родинками, настройки апскейла в Magnific и промпт, чтобы оживить кадр в Kling 4.0.
tool: Nano Banana 3
tags: фото, реализм, промпты
date: 2026-12-17
publish_at: 2026-12-17T14:00:00+01:00
source: carousel
cover: realism.jpg
pdf: realism-guide.pdf
---

Кожа в нейросетях обычно выходит пластиковой: ровный тон, ни одной поры, блеск как у манекена. Этот промпт делает наоборот: макро-кадр, где видно каждую пору, пушок на свету и родинку со своей тенью. Меняешь три поля, остальное оставляешь как есть.

## Как сделать

1. Открой **Nano Banana 3**, поставь разрешение 4K.
2. Вставь мастер-промпт и замени три поля в квадратных скобках: часть тела, тон кожи и одно несовершенство.
3. Прогони кадр через апскейл Magnific с настройками ниже: он дорисует микропоры и волоски.
4. Оживи кадр в **Kling 4.0**: загрузи его как стартовый кадр, вставь промпт движения и поставь 5 секунд.

Меняй одно поле за раз, так видно, что именно влияет на результат. Шрам, родинка или щетина делают кадр живее идеально чистой кожи.

## Мастер-промпт

```prompt
Extreme macro photograph of [BODY_PART]. [SKIN_TONE] skin. Photorealistic, shot on medium format film. Raking side-top light at 45 degrees reveals every pore as a 3D crater with its own micro-shadow. Shallow depth of field — critical sharpness in the center, gentle optical falloff at edges. Visible: individual pore openings with depth, vellus peach fuzz catching sidelight, natural sebum sheen (uneven, concentrated on convex surfaces), subsurface color variation (veins, capillary flush, melanin gradients), micro-wrinkles between major features. [IMPERFECTION] rendered with full physical accuracy — casting micro-shadow, distinct texture from surrounding skin. Skin fills 85% of frame. Fine organic film grain throughout. Zero digital sharpening — all sharpness is optical. Lifted blacks — shadow detail preserved inside every pore. Soft highlight rolloff — specular sheen never clips. No makeup, no retouching, no smoothing, no filters. The skin must look uncomfortably real — a dermatological study shot by a cinematographer.
```

Негативный промпт не убирай, иначе модель загладит кожу:

```prompt
airbrushed, smooth skin, uniform tone, beauty lighting, ring light, porcelain, digital sharpening halos, symmetrical pore patterns, CGI, plastic, silicone, flat lighting, text, logos, watermarks
```

## Апскейл в Magnific

Preset Low, Scale 2x, Creativity −3, HDR 0, Resemblance 3, Fractality 0. Промпт апскейла:

```prompt
Add micro pores, micro hairs and sharp skin texture.
```

## Промпт движения для Kling 4.0

```prompt
Extreme macro shot, locked-off camera with a very slow push-in. Subtle natural micro-movement only: the skin shifts gently with breathing, peach fuzz moves slightly, the specular sheen glides softly across the surface. Keep every pore, hair and imperfection exactly as in the image. No morphing, no smoothing, no new objects. Medium format film look, fine grain, shallow depth of field.
```

На макро любое резкое движение выдаёт нейросеть, поэтому движения тут почти нет. Склей шесть таких кадров подряд под музыку, и получится ролик в духе дорогой рекламы.

## Что внутри PDF

1. **Как это работает:** четыре шага от промпта до видео и советы.
2. **Семь приёмов реализма:** свет, глубина резкости, микродетали, плёнка.
3. **Мастер-промпт** целиком, с разбором трёх полей.
4. **Шесть готовых кадров:** ухо, лоб, губы, шея с тату, глаз, палец с пластырем. Каждый с полным промптом и результатом.
5. **Оживление в Kling 4.0:** шаги и промпт движения.

Идея и основа промптов: гайд invideo «Realism Formula». Кадры, тексты и оформление наши.
