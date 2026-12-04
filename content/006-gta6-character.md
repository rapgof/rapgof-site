---
n: 6
type: workflow
slug: gta6-character
title: Сделай себя персонажем GTA 6 — 3 промпта
desc: Портрет из своего фото в стиле рендера GTA 6, лист персонажа в одежде с любого референса и анимация, где персонаж говорит твоим голосом.
tool: Seedream 5.5
tags: Seedance 2.5, GTA 6, персонаж, референс-лист
date: 2026-11-24
source: reel
cover: gta6-character.jpg
assets: gta6-character
---

Из трёх нейросетей похожим на персонажа игры получилось только у Seedream 5.5. У остальных выходило просто фото. Потом переодеваем персонажа по референсу одежды и оживляем лист персонажа в Seedance 2.5.

![Слева фото, справа персонаж GTA 6](compare.jpg)

## Шаг 1. Портрет в стиле GTA 6

Прикрепи своё фото и отправь промпт в Seedream 5.5. Блок IDENTITY описывает меня: перепиши его под свою внешность и одежду.

```prompt
Use the reference image ONLY as an identity reference. Preserve the man's recognizable facial identity, facial structure, proportions, and distinctive features with maximum accuracy. Ignore the reference background, lighting, and any photographic distortion.
Create a brand-new image: a re-rendered 3D video game character model of this man, STRICTLY FRONT-FACING, perfectly centered, symmetrical head-and-shoulders portrait, presented in the style of a polished Unreal Engine 5 character viewer for a AAA open-world crime game, closely matching the GTA VI in-game character render aesthetic.
CAMERA ANGLE AND COMPOSITION — CRITICAL:
Perfect frontal view, 0-degree yaw, 0-degree pitch, 0-degree roll.
The character faces the camera DIRECTLY, with the entire face perfectly parallel to the image plane.
Both eyes are equally visible and positioned at exactly the same horizontal level. Both ears are visible equally. The nose points straight toward the camera.
The head is perfectly upright, with absolutely no rotation, tilt, or turn in any direction.
Both shoulders are equally visible, perfectly balanced and aligned horizontally. The torso faces directly forward, parallel to the camera.
Camera positioned exactly at eye level, directly in front of the character, centered on the vertical axis of the face.
Use a neutral portrait-lens perspective equivalent to 85mm, without wide-angle distortion.
Symmetrical, centered composition, cropped from the upper chest upward. Entire bald head visible with comfortable space above it.
Neutral, straight-ahead gaze, looking directly into the camera.
This is a straight-on character identity portrait, NOT a cinematic three-quarter portrait.
IDENTITY:
Male, around 40 years old, completely bald head with very short subtle hair stubble on the sides and scalp. Light skin with a slightly warm tone. Elongated oval face, strong masculine facial structure, defined cheekbones, moderately sharp jawline, straight medium-width nose, light hazel-green eyes with warm golden-brown tones near the pupils, thick dark eyebrows, short salt-and-pepper facial stubble around the jaw, chin, and upper lip.
Calm, serious, neutral expression. Mouth closed, no smile. Keep the exact recognizable likeness of the man from the reference image.
No glasses, sunglasses, headwear, or accessories on the head.
CLOTHING:
Light-gray knitted crew-neck sweater with a visible white undershirt collar, matching the reference outfit.
STYLE AND RENDERING LANGUAGE:
This must read instantly as a next-gen real-time video game character render, NOT as a photograph.
Strong GTA VI-inspired visual language: polished AAA protagonist render, semi-stylized but grounded realism, clean facial sculpting, slightly idealized character design, subtle simplification of skin detail, smooth texture treatment, and a refined in-engine character presentation.
The face should look like a handcrafted AAA game character model: sculpted facial planes, clean topology, naturally balanced facial anatomy, and subtle stylization while preserving the person's identity.
Skin should be smooth and game-rendered, with soft baked detail, controlled subsurface scattering, gentle specular response, and no photographic pores or hyper-detailed skin microtexture.
Eyes should be glossy and slightly stylized in the way premium game characters are rendered, with crisp catchlights and polished iris shading.
The bald scalp should have smooth 3D geometry, subtle texture variation, and faint hair-stubble shading rather than photographic scalp detail.
Facial hair should appear as clean, short game-asset stubble rather than camera-captured beard texture.
The sweater should have clean, slightly stylized fabric rendering with visible knitted structure, normal-mapped folds, and the material clarity typical of high-end game characters.
AESTHETIC TARGET:
Premium Rockstar-style character model, closely resembling a GTA VI in-game protagonist.
Believable but not photorealistic, slightly idealized but not cartoonish. Clean, sharp, polished, unmistakably like a modern AAA open-world game character.
The image should resemble a frontal character identity render from a professional game development character library, not a dramatic promotional poster.
LIGHTING:
Neutral Unreal Engine character model-viewer lighting.
Soft, even frontal white key light, balanced fill illumination on both sides of the face, subtle white rim light for silhouette separation, and light ambient occlusion.
Lighting must be symmetrical and must not create strong directional shadows.
No colored lights, no bloom, no dramatic cinematic lighting.
BACKGROUND:
Flat neutral mid-gray seamless background.
Everything sharp, no depth of field. No photographic lens effects.
STRICTLY AVOID:
Three-quarter view, 3/4 angle, angled portrait, side view, profile view, head rotation, head tilt, turned shoulders, asymmetric camera position, low-angle camera, high-angle camera, cinematic framing, looking away, photograph, photorealistic skin, visible pores, DSLR look, film grain, studio photography, selfie distortion, cartoon, cel-shading, Pixar, anime, caricature, exaggerated wrinkles, beauty retouching, identity drift.
```

## Шаг 2. Лист персонажа в новой одежде

Нужны две картинки: Image A — референс одежды, например с Pinterest, Image B — портрет из шага 1. Блок OUTFIT опиши под свой референс.

```prompt
Use Image A only as the outfit and style reference, and use Image B only as the identity reference.

Image A = the clothing/style reference.
Image B = the face and body identity reference.

Create a 3-panel video game character asset sheet of the bald man from Image B, rendered as a real-time Unreal Engine 5 character in a GTA VI in-game protagonist style. The character must keep the exact recognizable identity of the bald man from Image B: same bald head, same eyebrows, same eyes, same facial structure, same jawline, same skin tone, same short salt-and-pepper stubble, same serious expression, and the same overall likeness. Do not give him hair, moustache changes, or a different face.

Layout: 3 vertical panels:
1) full-body front view
2) full-body back view
3) close-up head portrait on the right

Pose: relaxed neutral standing pose, arms at the sides, feet slightly apart.

OUTFIT:
Dress the bald man in the outfit inspired by Image A:
- open short-sleeve tropical / Miami-style shirt with a relaxed fit, in a faded green-teal tone with a pastel all-over print
- light beige or off-white fitted tank top underneath
- gold chain necklace
- dark charcoal-gray cargo shorts
- white Nike low-top sneakers
- white crew socks

Important:
- Keep the bald head exactly bald.
- Keep the face exactly based on Image B.
- Apply the outfit and overall cool GTA-style vibe from Image A, but do not copy tattoos.
- No neck tattoos, no chest tattoos, no arm tattoos.
- The shorts must be dark gray cargo shorts, not pants or denim shorts.
- The shoes must be white Nike sneakers with white socks.

Back view:
Show the back of the open tropical shirt, the back of the dark gray cargo shorts, white socks, and white Nike sneakers.

Close-up portrait:
Show the bald man’s head and upper chest in the same Unreal Engine 5 / GTA VI render style, wearing the tropical shirt open over the tank top, with the gold chain visible.

Render style:
This must read instantly as a polished next-gen video game character sheet, not a photograph. Strong GTA VI-inspired visual language, with a clean AAA character-model presentation. Semi-stylized but grounded realism. Smooth game-rendered skin, slightly simplified skin detail, no photographic pores, glossy rendered eyes, clean facial sculpting, crisp materials, and a polished in-engine look. Clothing should look like game assets with normal-mapped fabric folds, clean material separation, and sharp silhouette definition.

Lighting:
Neutral engine model-viewer lighting. Soft even white key light from the front, white fill light, subtle white rim light for separation, light ambient occlusion. No colored lights, no bloom.

Background:
Flat neutral mid-gray seamless background, identical across all three panels, with soft contact shadow under the feet.

Everything sharp, no depth of field. Clearly a video game character model sheet, not a photograph.

Avoid:
changing his identity, adding hair, changing the bald head, tattoos, photorealistic pores, film grain, selfie look, cartoon, cel-shading, Pixar, anime, exaggerated proportions, different shoes, different shorts, or readable brand text. sunglasses, eyeglasses, glasses resting on the head, eyewear, head accessories
```

## Шаг 3. Анимация с твоим голосом

Загрузи в Seedance 2.5 лист из двух панелей (персонаж в полный рост и портрет) и запись своего голоса как референс. Персонаж пройдётся, повернётся и скажет фразу твоим голосом.

<video src="turnaround.mp4" controls playsinline preload="metadata"></video>

```prompt
Animate the exact GTA VI-style character from the uploaded split-screen reference image. Preserve the original two-panel layout, framing, camera angles, character sizes and proportions EXACTLY as shown in the reference image.
LEFT PANEL: The full-body character walks forward with relaxed confident swagger, natural steps and loose arm swing, then stops and slowly rotates from front view to side profile, back view, and returns to front.
RIGHT PANEL: Animate the existing portrait exactly as framed in the reference image. Maintain the original head-and-shoulders composition, identical face size, camera distance, head position and visible shoulder area throughout the entire video. The character speaks the uploaded audio with accurate lip sync, natural blinking and subtle head movements. He gives ONE brief, natural closed-mouth smile between spoken lines, then returns to a neutral expression.
CAMERA: Both cameras remain completely locked and stationary. Absolutely no zooming, no push-in, no reframing, no cropping changes, no camera movement. The right portrait must remain the EXACT SAME SIZE from the first frame to the last.
STYLE: GTA VI / Unreal Engine 5 character animation, neutral gray background, thin black vertical divider. Preserve exact character identity, bald head, outfit and game-rendered appearance. No photorealistic transformation, no new accessories.
```
