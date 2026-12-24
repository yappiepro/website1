# SEO-аудит сайта — 24.12.2026

Срез снят с опубликованного сайта и live sitemap. Google Search Console API, Google URL Inspection и Яндекс.Вебмастер доступны. Внешние ссылки проверены HTTP-запросами; статусы 401/403/429 и сетевые ошибки отмечены как неопределённые, а не как подтверждённые поломки.

## Краткий вывод

- Основные URL из sitemap доступны: **172 из 172 отвечают HTTP 200**, внутренних ссылок на 404 и внутренних ссылок на редиректы не найдено.
- В текущем sitemap **133 URL уже индексированы Google**, **39 не индексированы**: 23 «Crawled — currently not indexed», 11 «URL is unknown to Google», 5 «Discovered — currently not indexed».
- В sitemap ошибочно/несогласованно остался `/offer/` с `noindex, follow`.
- Пять indexable страниц услуг доступны и связаны внутренними ссылками, но отсутствуют в live sitemap. Четыре из них Google в последний раз обходил 15 декабря, когда видел старый noindex; сейчас live HTML уже говорит `index, follow`.
- `noindex` сейчас стоит на всём разделе `/knowledge/` — главной, темах и постах — и раздел исключён из sitemap. Google пока обработал изменение только для одного из 146 ранее известных Knowledge URL.

## Sitemap и индексация

Live sitemap включает **172 URL**: 12 основных и 160 блоговых. Все возвращают HTTP 200 и имеют title, meta description и один H1. Дублей title не найдено.
- Проверка структурированных данных: JSON-LD разобран без ошибок на всех 172 URL. В 445 проверенных изображениях нет пропущенного `alt`.
- Яндекс.Вебмастер отдал 83 URL в доступной API-выборке; 71 совпал с live sitemap. Это выборка, поэтому её нельзя трактовать как полный перечень индекса.
- Последнее чтение sitemap Яндексом в API: blog — 28.09, pages — 05.10, sitemap index — 10.10. Ошибок у карт нет, но чтение заметно отстаёт от текущей версии сайта.

### Страницы услуг

В production обнаружены 5 страниц с `index, follow` и canonical на себя, которых нет в live sitemap:

- `https://artemselifanov.ru/services/avtomatizaciya-i-chat-boty/`
- `https://artemselifanov.ru/services/sozdanie-sajtov/`
- `https://artemselifanov.ru/services/seo-prodvizhenie/`
- `https://artemselifanov.ru/services/kontent-marketing-i-socseti/`
- `https://artemselifanov.ru/services/internet-reklama/`

У четырёх Google URL Inspection пока хранит старое состояние `Excluded by noindex` с обходом 15.12; текущий HTML уже отдаёт `index, follow`. Для `/services/internet-reklama/` Google пока показывает `URL is unknown to Google`. Эти страницы нужно включить в обновлённую карту после генерации и проверки production-маршрутов.

В рабочей копии есть незакоммиченные изменения `nuxt.config.ts` и `scripts/generate-sitemap.mjs`, которые добавляют новые service routes в prerender и sitemap. Семь дополнительных URL из этих изменений сейчас на production дают HTTP 404. Их содержимое также есть в локальных незакоммиченных файлах, поэтому live-состояние не подтверждает ещё успешную генерацию. Перед публикацией проверьте, что build создаёт для них реальные страницы и только после этого публикуйте sitemap.

## Knowledge: выполнено ли закрытие коротких постов

Commit с `noindex, follow` для `/knowledge/` датирован 14.12.2026. Сейчас главная, страницы тем и посты Knowledge отдают HTTP 200 с `noindex, follow`, а раздел отсутствует в sitemap. Значит, правило на сайте опубликовано и применяется ко всему разделу.

Google URL Inspection по 146 старым Knowledge URL на 24.12 показывает: **92 ещё имеют статус «Submitted and indexed»**, **21 «Crawled — currently not indexed»**, **24 redirect** (варианты без завершающего слеша), **8 URL unknown**, и только **1 «Excluded by noindex tag»**. После 14.12 Google переобошёл только один URL — пост `/knowledge/post/292`, 22.12. Остальные статусы опираются на более ранние обходы.

Вывод: закрытие внедрено на сайте, но удаление старых постов из Google ещё не завершилось. Текущие 92 «indexed» нельзя считать доказательством, что Google игнорирует `noindex`: у них нет нового обхода после изменения. Наблюдать до повторного обхода; метрики Knowledge в последней неделе уже снизились с 2 кликов/97 показов до 0 кликов/53 показов, но окно короткое.

## Редиректы и старые URL

Среди 470 URL, которые Google показывал за год, live HTTP проверка нашла 139 редиректов. Все 139 — один переход с URL без завершающего `/` на URL со `/`, конечный ответ 200. Редиректных URL в текущем sitemap и внутренних ссылок на редиректы нет. Это штатная нормализация, не цепочка на закрытую страницу.

Четыре старых URL из GSC возвращают 404; каждый имел 0 кликов и 1 показ за год, текущих внутренних ссылок на них не найдено:

- `https://artemselifanov.ru/blog/konsalting-c-nulya/`
- `https://artemselifanov.ru/blog/neyroseti-dlya-generatsii-izobrazhenii`
- `https://artemselifanov.ru/blog/odnostranichnyy-saita`
- `https://artemselifanov.ru/blog/odnostranichnyy-%D1%81%D0%B0%D0%B9%D1%82`

Если для этих адресов есть точная актуальная замена — поставить прямой 301 на неё. Если замены нет, оставить 404/410 и убрать остаточные ссылки. Не перенаправлять все на главную.

## Битые внешние ссылки

Проверено **686 уникальных внешних ссылок** со страниц sitemap. Подтверждённый итоговый HTTP 404 — **30** адресов. У каждого указана страница-источник:

- `https://2026.stateofjs.com/en-US/features/data-layer/` — источник: `https://artemselifanov.ru/blog/rest-api-vs-graphql/`
- `https://academy.yandex.ru/courses/direct` — источник: `https://artemselifanov.ru/blog/yandex-direct-dlya-biznesa/`
- `https://bubble.io/blog/no-code-glossary/` — источник: `https://artemselifanov.ru/blog/chto-takoe-nocode/`
- `https://continue.dev/docs` — источник: `https://artemselifanov.ru/blog/ii-dlya-koda-copilot-cursor/`
- `https://docs.databricks.com/en/notebooks/databricks-assistant.html` — источник: `https://artemselifanov.ru/blog/ii-dlya-analitiki/`
- `https://hbr.org/2006/01/closing-the-gap-the-art-of-selling-services` — источник: `https://artemselifanov.ru/blog/kak-prodat-svoi-uslugi/`
- `https://hbr.org/2011/10/manage-your-work-manage-your-life` — источник: `https://artemselifanov.ru/blog/chto-takoe-networking/`
- `https://hbr.org/2008/01/managing-yourself-a-brand-called-you` — источник: `https://artemselifanov.ru/blog/chto-takoe-lichnyy-brend/`
- `https://hbr.org/2023/06/how-to-build-a-strong-personal-brand` — источник: `https://artemselifanov.ru/blog/kak-sozdat-lichnyy-brend/`
- `https://hh.ru/article` — источник: `https://artemselifanov.ru/blog/lichnyy-brend-dlya-naemnika/`
- `https://javascript.info/ru` — источник: `https://artemselifanov.ru/blog/frontend-razrabotka/`
- `https://keithferrazzi.com/never-eat-alone/` — источник: `https://artemselifanov.ru/blog/kak-razvit-set-kontaktov/`
- `https://max.ru/join/SFsv9-wXr61buZwRkTSUm74ablM_yss3RXWimOOmJtU` — источник: `https://artemselifanov.ru/business/`
- `https://mypl.pro/blog/react-native/-vs-flutter-v-2026-chto-vybrat-dlya-mobil-nogo-prilozheniya` — источник: `https://artemselifanov.ru/blog/react-native/`
- `https://ramp.com/blog/ai-index` — источник: `https://artemselifanov.ru/blog/claude-dlya-biznesa/`
- `https://set.ki/ecaPSPa` — источник: `https://artemselifanov.ru/consultation/`, `https://artemselifanov.ru/offer/`, `https://artemselifanov.ru/networking-rules/`, `https://artemselifanov.ru/study/`; ещё 146 страниц
- `https://support.wix.com/ru/article/wix-adi-getting-started` — источник: `https://artemselifanov.ru/blog/ii-dlya-sozdaniya-sayta/`
- `https://tilda.cc/ru/prices/` — источник: `https://artemselifanov.ru/blog/skolko-stoit-sozdat-sayt/`
- `https://webflow.com/blog/no-code` — источник: `https://artemselifanov.ru/blog/chto-takoe-nocode/`
- `https://www.1c-bitrix.ru/prices/` — источник: `https://artemselifanov.ru/blog/platformy-dlya-sozdaniya-saytov/`
- `https://www.hootsuite.com/resources/social-media-content-calendar` — источник: `https://artemselifanov.ru/blog/kontent-dlya-socsetey/`
- `https://www.goodreads.com/quotes/9402777` — источник: `https://artemselifanov.ru/blog/chto-takoe-lichnyy-brend/`
- `https://www.hubspot.com/social-media-marketing` — источник: `https://artemselifanov.ru/blog/smm-dlya-biznesa/`
- `https://www.nngroup.com/articles/wireframing-101/` — источник: `https://artemselifanov.ru/blog/prototip-sayta/`
- `https://www.theverge.com/2025/1/27/24352842/deepseek-r1-openai-china-nvidia-stock` — источник: `https://artemselifanov.ru/blog/deepseek-chto-eto-i-chem-otlichaetsya-ot-chatgpt/`
- `https://www.tgu-dpo.ru/news/2026/08/03/luchshie-besplatnye-konstruktory-saitov/` — источник: `https://artemselifanov.ru/blog/besplatnyy-sayt/`
- `https://yandex.ru/webmaster/` — источник: `https://artemselifanov.ru/blog/kak-vybrat-domen-i-hosting/`, `https://artemselifanov.ru/blog/kak-nazvat-sayt/`
- `https://yandex.ru/support/metrica/goals/about.html` — источник: `https://artemselifanov.ru/blog/sozdanie-sayta-dlya-biznesa/`
- `https://yandex.ru/support/metrica/ecommerce/concept.html` — источник: `https://artemselifanov.ru/blog/razrabotka-internet-magazina/`
- `https://yandex.ru/support/metrica/reports/webvisor.html` — источник: `https://artemselifanov.ru/blog/ux-dizayn-dlya-sayta/`

Отдельный приоритет — ссылка Max `/join/...`: она встречается на многих страницах и завершается 404 на `setka.ru/not-found`. Её нужно заменить на действующий адрес. 55 остальных ссылок получили не-200/не-404 ответы или сетевую ошибку (403, 429, SSL, timeout и т. п.); их статус пока нельзя считать подтверждённой поломкой. Полный список со статусом и redirect target находится в `external-links-live-2026-12-24.json`.

## Результат контентных обновлений и цифры

За годовой период Google API (данные доступны по 21.12): **979 кликов, 118 479 показов, 470 URL с данными**. Яндекс.Вебмастер за 24.12.2025–21.12.2026: 168 запросов, 450 показов и 19 кликов. За его последнюю постраничную выборку 07–20.12: 25 URL, 248 показов и 7 кликов.

| Google, 7 дней | Клики | Показы | URL с данными |
|---|---:|---:|---:|
| До релиза, 08–14.12 | 69 | 8 146 | 161 |
| После обновления, 15–21.12 | 17 | 4 217 | 154 |
| Изменение | −52 (−75%) | −3 929 (−48%) | −7 |

Это ранний негативный сигнал, но не доказательство, что правки вызвали падение: окно короткое и Google почти не переобошёл страницы после изменений. У пяти страниц, обновлённых 8–9 декабря, ни одна не была переобойдена после обновления: последняя дата обхода варьируется от 22.08 до 05.12. Три страницы получили меньше показов в сравнении недель; у двух за обе недели данных нет. Сейчас ещё нельзя надёжно оценить, сработали ли новые Title/Description.

## Что обновлено в SEO-папке

- `pages.csv`: повторно выгружены Google и Яндекс метрики; добавлены 21 URL из live sitemap и 5 связанных indexable service URL; добавлены четыре поля текущего HTTP/индексационного снимка. Теперь 184 URL-записи и 35 колонок: 172 live sitemap + 5 service URL вне sitemap + 7 исторических URL.
- `google-indexing-progress.json` и `google-indexing-check-2026-12-24.json`: заменены на свежую проверку всех 172 sitemap URL, чтобы следующие локальные скрипты не брали статусы от 15 декабря.
- `url-audit-2026-12-24.csv`: 500 URL из GSC и live sitemap с HTTP, редиректом, metadata, индексом и метриками.
- `seo-audit-2026-12-24.json` и `external-links-live-2026-12-24.json`: полные технические результаты.

## Приоритет действий

1. Убрать `/offer/` из sitemap либо убрать `noindex`, если страница должна индексироваться.
2. Сверить production sitemap с текущей локальной генерацией; включить 5 уже живых service pages. Для семи новых service URLs сначала получить HTTP 200 после build/deploy, затем оставлять их в sitemap.
3. Заменить 30 подтверждённых внешних 404; отдельно исправить sitewide Max ссылку.
4. Дождаться повторного обхода Knowledge и пяти обновлённых статей; через 2–4 недели повторить URL Inspection и сравнить недельные метрики.
5. Послать актуальную sitemap в Яндекс после публикации, затем проверить дату её обработки в API.
6. Для четырёх старых 404 выбрать: прямой 301 только на релевантную замену или оставить 404/410.
