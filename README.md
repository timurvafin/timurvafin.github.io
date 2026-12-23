# timurv.ru

Персональный сайт-резюме Тимура Вафина. Статика, без сборки — GitHub Pages
раздаёт содержимое ветки `main` как есть.

- `index.html` — вся разметка страницы
- `styles.css` — стили (сетка 1160px, две колонки по 560px, шрифт Manrope)
- `assets/` — иконки, favicon, og-картинка; `name.svg` — исходник имени (в страницу вставлен инлайн, для анимации по буквам)
- `assets/gsap.min.js` — GSAP 3 (вендор, без CDN); обновление: `curl -sSL -o assets/gsap.min.js https://cdn.jsdelivr.net/npm/gsap@3/dist/gsap.min.js`
- `assets/hero-anim.js` — анимация hero при загрузке; тот же таймлайн использует sting-видео в хабе (`projects/timurv-ru/video/`)
- `robots.txt`, `sitemap.xml`, `llms.txt` — для поисковиков и AI-агентов; новую страницу добавь в `sitemap.xml` и `llms.txt`, при правке страницы обнови её `lastmod`
- `404.html` — страница ошибки
- `CNAME` — кастомный домен `timurv.ru`

## Локальный просмотр

```sh
python3 -m http.server 8000
# http://localhost:8000
```

## Деплой

Push в `main` — Pages пересобирает сайт автоматически (1–2 минуты).

История проекта и контекст — в персональном хабе: `projects/timurv-ru/`.
