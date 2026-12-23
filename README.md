# ПОС-Стандарт — сайт

Статический сайт [pos-standart.ru](https://pos-standart.ru) с 3D-сценой (Three.js), портфолио чертежей и базой знаний.

## Что добавлено в «вишенке» (2026-12)

- **cherry-visual** — премиальный визуальный слой (типографика Cormorant Garamond + Onest, стеклянные плашки, киношная рамка 3D-сцены) в стиле, близком к [Резиденция Рощино](https://roshchino-residence.ru/), с сохранением фирменной палитры ПОС-Стандарт.
- **device-accelerator** — определение типа устройства и качества сети до загрузки тяжёлого контента; режимы `perf-lite` / `perf-balanced` / `perf-full`.
- **Service Worker** (`sw.js`) — кэш оболочки сайта для быстрых повторных визитов (на HTTPS).

## Локальный просмотр

```bash
npm run serve
```

Откройте http://localhost:4173

## Деплой

Подходит любой статический хостинг (GitHub Pages, Netlify, nginx). Корень сайта — эта папка. Для GitHub Pages: ветка `main`, папка `/` (root).

## Проверка

```bash
python3 scripts/check-html.py
```