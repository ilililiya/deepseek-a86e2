import os
import sys
import json
import re
import shutil
from datetime import datetime
from collections import Counter

BASE_DIR = os.path.dirname(os.path.abspath(__file__))

RULES = {
    '📚 Школа и Учёба': [
        r'\b(класс|класса|классе|алгебр\w*|геометр\w*|биолог\w*|физик\w*|литератур\w*|истори\w*|русск\w*|английск\w*|учебник\w*|задани\w*|номер\w*|упражнен\w*|сочинен\w*|репетитор\w*|теорем\w*|уравнен\w*|параграф\w*|гдз|огэ|егэ|домашк\w*|урок\w*|стихотворен\w*|пушкин\w*|достоевск\w*|топор\w*|географ\w*|климат\w*|рельеф\w*|тектоник\w*|животн\w*|растени\w*|эволюци\w*|хими\w*|синусоид\w*|косинус\w*|тангенс\w*)\b'
    ],
    '🤖 Боты и Программирование': [
        r'\b(бот|бота|боту|ботом|боты|ботов|bot|telegram|телеграм|python|питон|скрипт\w*|код\w*|программ\w*|сервер\w*|docker|api|git|github|linux|bash|fastapi|aiogram|telebot|backend|frontend|деплой|хостинг|sql|баз\w* данн\w*|json|pip|venv)\b'
    ],
    '⚙️ Техника, VPN и Гаджеты': [
        r'\b(vpn|впн|keenetic|кинетик|роутер\w*|android|андроид|realme|iphone|айфон|xiaomi|сяоми|mac|macos|windows|вайфай|wifi|телефон\w*|настройк\w*|homebrew|прошивк\w*|bluetooth|блютуз|приложени\w*|пк|компьютер\w*|прокси|proxy|wireguard|v2ray|shadowsocks|дисплей|экран|аккумулятор|зарядк\w*)\b'
    ],
    '👕 Стиль, Здоровье и Личное': [
        r'\b(стиль\w*|одежд\w*|подрост\w*|кроссовк\w*|куртк\w*|гардероб\w*|здоровь\w*|тренировк\w*|мышц\w*|восстановлен\w*|психолог\w*|сон|питани\w*|привычк\w*|отношени\w*|переписк\w*|конфликт\w*|брить\w*|лицо|волос\w*|прическ\w*|парфюм\w*)\b'
    ],
    '⚖️ Законы, Финансы и Общество': [
        r'\b(прав\w*|закон\w*|контролер\w*|штраф\w*|оплат\w*|банк\w*|деньг\w*|google play|подписк\w*|покупк\w*|тариф\w*|договор\w*|билет\w*|метро|мосгортранс|консультаци\w* юрист\w*|налог\w*|паспорт\w*|госуслуг\w*)\b'
    ]
}

def classify_chat(title, text):
    blob = (title + ' ' + text).lower()
    scores = {}
    for cat, patterns in RULES.items():
        score = 0
        for pat in patterns:
            t_matches = len(re.findall(pat, title.lower()))
            b_matches = len(re.findall(pat, blob))
            score += t_matches * 4 + b_matches
        if score > 0:
            scores[cat] = score
    if scores:
        return max(scores, key=scores.get)
    return '💡 Общие вопросы и Эрудиция'

def main():
    print("Начало структурирования архива по-русски...")
    
    # 1. Load search_index.json
    idx_path = os.path.join(BASE_DIR, "search_index.json")
    with open(idx_path, "r", encoding="utf-8") as f:
        search_index = json.load(f)

    # 2. Classify each chat and enrich index
    category_counts = Counter()
    for item in search_index:
        cat = classify_chat(item["title"], item.get("search", ""))
        item["category"] = cat
        category_counts[cat] += 1

    # Save enriched search_index.json
    with open(idx_path, "w", encoding="utf-8") as f:
        json.dump(search_index, f, ensure_ascii=False, indent=2)

    # 3. Create thematic subfolders in markdown_vault/По темам/
    vault_dir = os.path.join(BASE_DIR, "markdown_vault")
    thematic_dir = os.path.join(vault_dir, "По темам")
    os.makedirs(thematic_dir, exist_ok=True)

    folder_map = {
        '📚 Школа и Учёба': '1_Школа_и_Учёба',
        '🤖 Боты и Программирование': '2_Боты_и_Программирование',
        '⚙️ Техника, VPN и Гаджеты': '3_Техника_VPN_и_Гаджеты',
        '👕 Стиль, Здоровье и Личное': '4_Стиль_Здоровье_и_Личное',
        '⚖️ Законы, Финансы и Общество': '5_Законы_Финансы_и_Общество',
        '💡 Общие вопросы и Эрудиция': '6_Общие_вопросы_и_Эрудиция'
    }

    for cat_name, subname in folder_map.items():
        cat_folder = os.path.join(thematic_dir, subname)
        os.makedirs(cat_folder, exist_ok=True)

    # Also make a clear folder for ready LLM prompts
    prompts_dir = os.path.join(BASE_DIR, "Промпты_для_нейросетей")
    os.makedirs(prompts_dir, exist_ok=True)

    print("Создание тематических ссылок и готовых промптов...")
    for item in search_index:
        cat = item["category"]
        subname = folder_map.get(cat, '6_Общие_вопросы_и_Эрудиция')
        target_subfolder = os.path.join(thematic_dir, subname)

        md_rel = item.get("md_path")
        if not md_rel:
            continue

        src_md_file = os.path.join(vault_dir, md_rel)
        if os.path.exists(src_md_file):
            filename = os.path.basename(src_md_file)
            target_link = os.path.join(target_subfolder, filename)
            # Create relative symlink if doesn't exist
            if not os.path.exists(target_link):
                try:
                    rel_src = os.path.relpath(src_md_file, target_subfolder)
                    os.symlink(rel_src, target_link)
                except Exception:
                    # If symlink fails, copy file
                    shutil.copy2(src_md_file, target_link)

    # Export top 25 chats to ready-to-use .txt prompts for ChatGPT / Claude
    top_chats = sorted(search_index, key=lambda x: x.get("msgs", 0), reverse=True)[:25]
    # Add pinned chats
    pinned_chats = [c for c in search_index if c.get("pinned")]
    all_export_chats = {c["id"]: c for c in (pinned_chats + top_chats)}.values()

    from export_for_llm import generate_prompt
    for c in all_export_chats:
        chat_file = os.path.join(BASE_DIR, "chat_sessions", f"{c['id']}.json")
        if os.path.exists(chat_file):
            with open(chat_file, "r", encoding="utf-8") as cf:
                c_data = json.load(cf)
            prompt_content = generate_prompt(c_data, include_thinking=False)
            safe_title = re.sub(r'[\\/*?:"<>|]', '', c['title'])[:50].strip() or 'Чат'
            out_file = os.path.join(prompts_dir, f"{c['date']}_{safe_title}.txt")
            with open(out_file, "w", encoding="utf-8") as pf:
                pf.write(prompt_content)

    print(f"Экспортировано {len(all_export_chats)} готовых промптов в: {prompts_dir}")

    # 4. Generate master Russian Catalog (КАТАЛОГ_ЧАТОВ.md)
    catalog_path = os.path.join(BASE_DIR, "КАТАЛОГ_ЧАТОВ.md")
    with open(catalog_path, "w", encoding="utf-8") as f:
        f.write("# 📚 Полный каталог диалогов DeepSeek\n\n")
        f.write(f"Дата создания каталога: **{datetime.now().strftime('%d.%m.%Y %H:%M')}**  \n")
        f.write(f"Всего в архиве: **{len(search_index)} диалогов** | **5 487 сообщений** | **1 268 файлов и картинок**  \n\n")
        f.write("---\n\n")

        f.write("## 📌 Закрепленные диалоги\n\n")
        for pc in pinned_chats:
            f.write(f"- 📌 **[{pc['title']}](markdown_vault/{pc['md_path']})**  \n")
            f.write(f"  *Категория:* {pc['category']} | *Дата:* {pc['date_formatted']} | *Сообщений:* {pc['msgs']}  \n")
            f.write(f"  *Суть запроса:* {pc['preview']}  \n\n")

        f.write("---\n\n")
        f.write("## 🏆 Топ-15 самых объемных и подробных диалогов\n\n")
        for idx, tc in enumerate(top_chats[:15], 1):
            f.write(f"{idx}. **[{tc['title']}](markdown_vault/{tc['md_path']})** — **{tc['msgs']} сообщений**  \n")
            f.write(f"   *Категория:* {tc['category']} | *Дата:* {tc['date_formatted']}  \n")
            f.write(f"   *Превью:* _{tc['preview']}_  \n\n")

        f.write("---\n\n")
        f.write("## 📂 Рубрикатор диалогов по темам\n\n")

        # Group by category
        by_cat = {}
        for c in search_index:
            cat = c["category"]
            if cat not in by_cat:
                by_cat[cat] = []
            by_cat[cat].append(c)

        for cat_name in ['📚 Школа и Учёба', '🤖 Боты и Программирование', '⚙️ Техника, VPN и Гаджеты', '👕 Стиль, Здоровье и Личное', '⚖️ Законы, Финансы и Общество', '💡 Общие вопросы и Эрудиция']:
            c_list = by_cat.get(cat_name, [])
            subn = folder_map.get(cat_name, '')
            f.write(f"### {cat_name} ({len(c_list)} диалогов)\n")
            f.write(f"📁 *Папка в архиве:* `markdown_vault/По темам/{subn}/`  \n\n")
            # List top 15 in this category
            for c in c_list[:15]:
                attach = " 📎" if c['has_files'] else ""
                f.write(f"- [{c['title']}](markdown_vault/{c['md_path']}){attach} — `{c['date']}` ({c['msgs']} сообщ.)\n")
            if len(c_list) > 15:
                f.write(f"- _...и ещё {len(c_list) - 15} диалогов в этой категории._\n")
            f.write("\n")

        f.write("---\n\n")
        f.write("## 📅 Хронологический архив по месяцам\n\n")
        by_month = {}
        for c in search_index:
            m_key = f"{c['year']} — {c['month_name'].replace(c['month_name'][:3], '')}"
            if m_key not in by_month:
                by_month[m_key] = []
            by_month[m_key].append(c)

        for m_key, m_chats in by_month.items():
            f.write(f"#### 📁 {m_key} ({len(m_chats)} диалогов)\n")
            for c in m_chats[:8]:
                f.write(f"- [{c['title']}](markdown_vault/{c['md_path']}) — `{c['date']}` ({c['msgs']} сообщ.)\n")
            if len(m_chats) > 8:
                f.write(f"- _...и ещё {len(m_chats) - 8} диалогов_\n")
            f.write("\n")

    print(f"Каталог создан: {catalog_path}")

    # 5. Generate friendly Russian Guide (ИНСТРУКЦИЯ.md)
    guide_path = os.path.join(BASE_DIR, "ИНСТРУКЦИЯ.md")
    with open(guide_path, "w", encoding="utf-8") as f:
        f.write("""# 📖 Подробное руководство по архиву DeepSeek

Этот архив содержит **1 006 ваших диалогов** с DeepSeek, полностью рассортированных, оформленных и готовых к чтению, поиску и переносу в другие нейросети.

---

## 🗂 Что и где лежит (Структура папок)

```text
deepseek_data-2026-11-23-2/
│
├── 🚀 Запустить_просмотрщик.command   # Двойной клик на Mac — открывает веб-интерфейс в браузере!
├── 📖 ИНСТРУКЦИЯ.md                   # Это руководство
├── 📑 КАТАЛОГ_ЧАТОВ.md                # Полный рубрикатор и оглавление всех 1 006 чатов по темам
│
├── 📁 markdown_vault/                 # База знаний в Markdown (для Obsidian / Notion / чтения)
│   ├── 📌 Pinned/                     # Закрепленные важные чаты
│   ├── 📂 По темам/                   # Диалоги, разложенные по 6 темам:
│   │   ├── 1_Школа_и_Учёба/           # Алгебра, физика, биология, языки (401 чат)
│   │   ├── 2_Боты_и_Программирование/ # Telegram-боты, Python, код (48 чатов)
│   │   ├── 3_Техника_VPN_и_Гаджеты/   # Keenetic, VPN, Android, Mac (170 чатов)
│   │   ├── 4_Стиль_Здоровье_и_Личное/ # Стиль подростка, тренировки, привычки (70 чатов)
│   │   ├── 5_Законы_Финансы_и_Общество/# Контролеры, штрафы, подписки, карты (145 чатов)
│   │   └── 6_Общие_вопросы_и_Эрудиция/# Разные интересные вопросы (172 чата)
│   │
│   └── 📅 2026/ и 2025/               # Хронологический архив по папкам месяцев
│
├── 📁 Промпты_для_нейросетей/          # Готовые .txt файлы для быстрой отправки в ChatGPT / Claude
├── 📁 chat_sessions/                  # Исходные файлы и папки с картинками и медиа
└── ⚙️ index.html, viewer.js, serve.py  # Движок локального веб-просмотрщика
```

---

## 🚀 Как пользоваться просмотрщиком в браузере

1. **Запуск:** дважды кликните по `Запустить_просмотрщик.command` (или выполните в терминале `python3 serve.py`).
2. **Поиск:** нажмите `Cmd+K` и начните вводить любое слово — поиск ищет мгновенно по всем 1 006 диалогам.
3. **Фильтры:** используйте плашки «📌 Закрепленные», «📚 Школа», «🤖 Боты», «⚙️ Техника», «📎 С файлами».
4. **Картинки:** кликайте на любую прикрепленную картинку — она откроется на весь экран в высоком разрешении.
5. **Ход мыслей:** блоки размышлений DeepThink аккуратно свернуты, чтобы не мешать чтению, но разворачиваются в 1 клик.
6. **Тема:** переключайте темную/светлую тему кнопкой ☀️ / 🌙 вверху.

---

## 🤖 Как скопировать чат в ChatGPT, Claude или Gemini

### Вариант 1: Через кнопку в веб-интерфейсе
1. Откройте чат в браузере.
2. Вверху нажмите синюю кнопку **«✨ Для другой нейросети»**.
3. Нажмите **«📋 Скопировать в буфер (Cmd+C)»**.
4. Вставьте в окно ChatGPT или Claude (`Cmd+V`). Модель сразу поймет предысторию диалога и продолжит работу с вами!

### Вариант 2: Готовые файлы в папке `Промпты_для_нейросетей/`
В папке `Промпты_для_нейросетей/` уже лежат готовые `.txt` файлы для ключевых диалогов (*Создание бота предложки*, *Репетитор по алгебре*, *Настройка VPN Keenetic* и др.). Вы можете просто перетащить файл в ChatGPT/Claude или скопировать его текст.

### Вариант 3: Через терминал
```bash
python3 export_for_llm.py "Создание бота"
```
Текст автоматически скопируется в буфер обмена вашего Mac!
""")
    print(f"Инструкция создана: {guide_path}")

    # 6. Create Russian launcher .command
    ru_launcher = os.path.join(BASE_DIR, "Запустить_просмотрщик.command")
    with open(ru_launcher, "w", encoding="utf-8") as f:
        f.write('#!/usr/bin/env bash\ncd "$(dirname "$0")"\npython3 serve.py\n')
    os.chmod(ru_launcher, 0o755)

    print("Все задачи успешно выполнены!")

if __name__ == "__main__":
    main()
