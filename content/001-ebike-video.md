---
n: 1
type: workflow
slug: ebike-video
title: Рекламный ролик электробайка из фото клиента
desc: Три промпта: реф-лист байка с логотипом, реф-лист персонажа из фото с Pinterest и 24-секундный ролик в Seedance 2.5, снятый «с телефона из машины».
tool: Seedance 2.5
tags: видео, реклама, референс-лист, продукт
date: 2026-11-13
source: reel
cover: ebike.jpg
assets: ebike
---

Ролик для бренда электробайков из одного фото клиента. Сначала делаем реф-лист байка, потом реф-лист райдера, а затем отдаём оба листа в Seedance 2.5 вместе с видео-референсом движения камеры.

## Шаг 1. Реф-лист электробайка

Загрузи фото байка клиента и отправь промпт. Логотип остаётся тем же, меняется только его цвет: на металлическое золото.

![Реф-лист электробайка ZAEBIKE](ebike-sheet.jpg)

```prompt
Create a professional product reference sheet of the electric bicycle from the uploaded reference image.
Views: Front view, side view, rear view, front three-quarter close-up, and top-down view. Arrange all views in a clean, structured grid layout, like a premium industrial product design reference sheet.
CRITICAL — LOGO PRESERVATION: The original logo on the electric bicycle must remain 100% identical to the reference image in every view. Preserve the exact lettering, typography, font, proportions, spacing, orientation, placement, and overall logo design. Change ONLY the logo color to metallic gold. The gold finish should look premium, realistic, and slightly reflective, with subtle metallic highlights. Do not redesign, reinterpret, regenerate, distort, or replace any letters or graphical elements of the original logo.
Preserve the bicycle's exact geometry, frame design, components, materials, and colors. Maintain perfect consistency across all views.
Style: Ultra-realistic professional product photography, not illustrated or 3D rendered. Clean light-gray studio background, natural softbox lighting, realistic reflections, accurate materials, and subtle shadows.
Include additional close-up detail swatches at the bottom, especially a macro shot of the original logo in its new metallic gold finish. Add minimal, professional labels for each view.
Ultra-detailed, photorealistic, premium commercial photography, cinematic quality, 35mm film grain, natural lighting.
```

## Шаг 2. Реф-лист персонажа

Загрузи фото с Pinterest: человека и образ, который нужен в ролике. Получишь три панели: спереди, сзади и портрет.

![Реф-лист персонажа из трёх панелей](rider-sheet.jpg)

```prompt
Use the uploaded photos as references to create a photorealistic character reference sheet of a beautiful adult woman, divided into three vertical panels on a neutral white or light-gray background. Preserve her exact identity, natural beauty, facial features, and body proportions. Reproduce the outfit directly from the uploaded references without redesigning or replacing it.

RIGHT PANEL — CLOSE-UP PORTRAIT:

A detailed portrait of the woman, cropped at the shoulders. Her face is front-facing, looking directly into the camera with a relaxed, neutral expression. Natural, soft, even lighting. Accurately preserve her eye shape and color, nose, lips, eyebrows, facial structure, skin tone and texture, hairstyle and hair color, and distinctive features such as freckles or moles. Beautiful, lifelike photographic detail with natural skin texture, no excessive retouching or artificial smoothing.

LEFT PANEL — FRONT VIEW, NECK DOWN:

The woman standing upright, facing the camera, with her arms relaxed along her body and feet shoulder-width apart. Show her entire body from the base of the neck to the feet, with both feet fully visible. IMPORTANT: her head and face must remain outside the frame, cropped cleanly at the base of the neck. This is a photographic crop, not a depiction of a headless body. Preserve her natural body shape, build, proportions, and the exact outfit from the reference photos.

MIDDLE PANEL — BACK VIEW, FULL BODY:

The same woman standing upright with her back to the camera, shown from the top of her head to the soles of her feet. Include her head and hairstyle as seen from behind. Her arms rest naturally along her body. Preserve her body proportions, hair length and texture, and all visible outfit details from the uploaded references.

GENERAL REQUIREMENTS:

The same woman and the same reference outfit across all three panels. Consistent soft studio lighting, color balance, and photographic style. Matching body scale in the front and back views. Clean background and clear vertical dividers between panels. Anatomically accurate proportions, realistic hands, natural skin texture, and sharp details. High-resolution professional reference photography. No text, labels, logos added to the layout, or watermarks.
```

## Шаг 3. Ролик в Seedance 2.5

Загрузи в Seedance 2.5 четыре референса и подпиши их так же, как в промпте:

| | |
|---|---|
| **@ebike** | реф-лист байка из шага 1 |
| **@rider2** | реф-лист персонажа из шага 2 |
| **@location2** | фото места: набережная, где едет байк |
| **@video1** | видео-референс с движением камеры, которое нужно повторить |

```prompt
Shot on a modern flagship smartphone (iPhone-style computational HDR, wide main lens), handheld by a passenger seated at the right-side window of a moving car — not a cinema rig, not a gimbal. Natural amateur camera imperfections throughout: micro-shake, occasional rolling-shutter wobble on quick repositioning, slight auto-exposure breathing as light changes. No stabilization, no cinema grain, no film halation — clean, crisp, slightly over-sharp phone-sensor look with rich, natural HDR dynamic range.

Camera positions, movement timing, and transition choreography matched almost exactly to @video1 (reference footage) — the same sequence of real physical camera repositioning the reference moves through (through the windshield, a glimpse of the car's interior trim, a flash of the side mirror, settling into side-profile tracking, dipping low toward the front wheel) performed here as ONE unbroken continuous take via natural hand movement — no hard cuts, no lens zoom, no dolly push/pull toward or away from the subject at any point, only the passenger's hand physically moving the phone between framings, exactly as in @video1. Sunset grade: warm amber-gold as the hero tone on skin and chrome, deep orange-pink sky and turquoise ocean as the dominant field colors, sun-bleached pastel and pavement tones as the base, soft warm shadows lengthening, light sea haze in the air. Continuous single take, camera never cuts, frame always alive.

Bike from @ebike: kickstand fully folded up and retracted against the frame throughout — the bike is in constant motion, the kickstand is never deployed or visible hanging down at any point. The ZAEBIKE wordmark on the frame and battery cover reads in its exact metallic gold color from the reference, catching the sunset light with a warm gold glint.

(00:00-00:04) Camera starts angled forward through the windshield, framing @rider2 and the bike from @ebike riding ahead on the right along the oceanfront boulevard from @location2 — Miami Beach promenade with its wave-pattern pavement, palm trees, and the ocean glinting beyond. Faint dash edge in the lower frame, warm low sunset flare arcing across the glass.

(00:04-00:08) The hand swings the phone across toward the right side of the car as it pulls level with the rider — mid-swing a sliver of the car's interior door trim/B-pillar grazes the inner edge of frame, rider now seen through the side glass at a middle distance, glass adding a faint warm reflection.

(00:08-00:10) The hand pushes the phone out through the lowered right window — the right side mirror flashes briefly into the edge of frame, catching a glint of the setting sun in its glass, before the camera settles fully outside into clear air.

(00:10-00:16) Camera holds a steady side-profile tracking position out the window, matching @video1's signature framing exactly. @rider2 — dressed in a Tomb Raider–style tactical outfit (fitted black tank top, camo cargo shorts, thigh holster straps, fingerless tactical gloves, tall black boots, hair pulled back, a trace of dirt and a wrapped forearm bandage) — pedals harder here, rising slightly off the seat and pulling a touch ahead before the car accelerates to match speed again. Background (palm trunks, promenade, beach, ocean) streaks with motion blur. Warm sunset rim light catches her skin, the gear buckles, and the bike's chrome fork and spokes. One brief natural autofocus hunt as the car crosses an uneven stretch of road — a half-second soft defocus, then a snap back to sharp. The gold ZAEBIKE wordmark on the frame is clearly legible through this stretch, kickstand tucked flush against the frame.

(00:16-00:20) The hand lowers the phone toward the bike's front wheel and fork for a closer, lower framing on the spinning wheel and battery pack, the gold logo on the battery cover catching clean direct sunset light and fully legible a second time. Background blur intensifies at this lower, closer angle. A second short autofocus hunt occurs as the road surface changes. No kickstand visible — it stays fully retracted against the frame throughout this close pass.

(00:20-00:24) Final beat: the hand rises back up to the side-profile framing as the boulevard straightens, @rider2 settling back into a steady matched pace beside the car, the ocean and palm-lined promenade rolling past behind her. Sunset light now deep and glowing, the earlier flare softening. The frame stays alive with natural handheld micro-motion through the very last moment — no push, no pull, no freeze.

Audio: Natural diegetic sound only — rushing wind through the open car window, steady tire hum on asphalt, the distant wash of ocean waves and faint gulls, electric motor whir and chain movement from the bike intensifying as she accelerates, rustle of palm fronds and passing traffic ambience, quiet engine hum from the car itself. High-quality sound design throughout. No music, no score.
```

Под свой продукт замени в промпте название бренда, наряд райдера и место.
