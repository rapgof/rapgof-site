# rapgof.com

Гайды и промпты из рилсов @rapgoff. Статический сайт на GitHub Pages (папка `docs/`, домен в `docs/CNAME`).

- Новый выпуск: файл `content/NNN-slug.md` с шапкой (`n`, `type: guide|prompt`, `slug`, `title`, `desc`, `tool`, `tags`, `date`, `reel`, `pdf`, `draft`).
- Промпт в тексте: блок ` ```prompt ` — получает лаймовую рамку и кнопку «Скопировать».
- PDF кладём в `content/files/`, в шапке `pdf: имя.pdf`.
- Сборка: `npm i && node build.mjs`, затем commit + push — сайт обновится сам.
