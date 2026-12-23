#!/bin/sh
# Скачивает тяжёлые WEBP с pos-standart.ru (для локального просмотра портфолио)
set -e
BASE="https://pos-standart.ru/assets/portfolio"
for f in \
  industrial-aboveground-20261105.webp \
  residential-aboveground-20261105.webp \
  residential-networks-20261105.webp \
  residential-preparation-20261105.webp \
  residential-underground-20261105.webp
do
  curl -fsSL "$BASE/$f" -o "assets/portfolio/$f"
  echo "ok $f"
done