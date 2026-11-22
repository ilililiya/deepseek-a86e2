#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Утилита для быстрого экспорта диалога DeepSeek в другую нейросеть (ChatGPT, Claude, Gemini).
Копирует готовый промпт с контекстом прямо в буфер обмена macOS (pbcopy).
"""

import os
import sys
import json
import argparse
import subprocess
from datetime import datetime

MONTH_RU_PROSE = {
    "01": "января", "02": "февраля", "03": "марта", "04": "апреля",
    "05": "мая", "06": "июня", "07": "июля", "08": "августа",
    "09": "сентября", "10": "октября", "11": "ноября", "12": "декабря"
}

def format_date_ru(iso_str):
    if not iso_str:
        return ""
    try:
        dt = datetime.fromisoformat(iso_str.replace("Z", "+00:00"))
        day = dt.day
        mon = MONTH_RU_PROSE.get(f"{dt.month:02d}", "")
        return f"{day} {mon} {dt.year}, {dt.strftime('%H:%M')}"
    except Exception:
        return iso_str[:10]

def copy_to_clipboard(text):
    try:
        process = subprocess.Popen('pbcopy', env={'LANG': 'en_US.UTF-8'}, stdin=subprocess.PIPE)
        process.communicate(text.encode('utf-8'))
        return True
    except Exception:
        return False

def generate_prompt(chat_data, include_thinking=False, max_messages=None):
    title = chat_data.get("title", "Без названия")
    inserted_at = chat_data.get("inserted_at", "")
    date_str = format_date_ru(inserted_at)
    
    messages = chat_data.get("messages", [])
    if max_messages and len(messages) > max_messages:
        messages = messages[-max_messages:]
        is_partial = True
    else:
        is_partial = False

    lines = []
    lines.append("Ты — продвинутый AI-ассистент. Ниже приведена история предыдущего диалога пользователя с DeepSeek.")
    lines.append("Пожалуйста, внимательно изучи этот контекст (поставленную задачу, ход обсуждения, принятые решения и текущее состояние).")
    lines.append("Будь готов продолжить беседу с этого места, отвечать на вопросы по ней или помогать в дальнейшей реализации проекта.")
    lines.append("")
    lines.append("=== ПАСПОРТ ДИАЛОГА ===")
    lines.append(f"Тема: {title}")
    if date_str:
        lines.append(f"Дата: {date_str}")
    lines.append(f"Всего сообщений в контексте: {len(messages)}" + (" (последние сообщения)" if is_partial else ""))
    lines.append("")
    lines.append("=== ИСТОРИЯ ПЕРЕПИСКИ ===")

    for m in messages:
        role = m.get("role", "USER")
        m_time = format_date_ru(m.get("inserted_at", ""))
        r_name = "ПОЛЬЗОВАТЕЛЬ" if role == "USER" else "АССИСТЕНТ (DeepSeek)"
        time_tag = f" - {m_time}" if m_time else ""
        lines.append(f"\n[{r_name}{time_tag}]:")

        thinking_text = ""
        main_text = ""
        files_info = []

        for fr in m.get("fragments", []):
            ftype = fr.get("type")
            if ftype in ("REQUEST", "RESPONSE", "TEMPLATE_RESPONSE"):
                main_text += fr.get("content", "")
            elif ftype == "THINK":
                thinking_text = fr.get("content", "")
            elif ftype == "FILE":
                for fl in fr.get("files", []):
                    sz_kb = round(fl.get("size", fl.get("file_size", 0)) / 1024, 1)
                    files_info.append(f"[Прикрепленный файл: {fl.get('file_name', 'файл')} ({sz_kb} КБ)]")
            elif ftype == "TOOL_SEARCH":
                queries = ", ".join(fr.get("queries", []))
                lines.append(f"[Поиск в интернете: {queries}]")

        for f_line in files_info:
            lines.append(f_line)

        if include_thinking and thinking_text.strip():
            lines.append(f"[Ход мыслей:\n{thinking_text.strip()}\n]")

        if main_text.strip():
            lines.append(main_text.strip())

    lines.append("\n=== КОНЕЦ ИСТОРИИ ДИАЛОГА ===")
    lines.append("Контекст передан. Напиши, что ты ознакомился с предысторией, кратко перечисли суть задачи и спроси пользователя, чем продолжить работу.")
    return "\n".join(lines)

def main():
    parser = argparse.ArgumentParser(description="Экспорт диалога DeepSeek для передачи в другую нейросеть.")
    parser.add_argument("query", nargs="?", help="Название чата (поиск по ключевым словам) или оставьте пустым")
    parser.add_argument("--id", help="Точный ID чата")
    parser.add_argument("--list", action="store_true", help="Показать последние 20 чатов")
    parser.add_argument("--thinking", action="store_true", help="Включать блоки рассуждений (DeepThink)")
    parser.add_argument("--last", type=int, help="Экспортировать только последние N сообщений")
    parser.add_argument("-o", "--output", help="Сохранить в файл вместо буфера обмена")
    parser.add_argument("--no-copy", action="store_true", help="Не копировать в буфер обмена macOS")
    args = parser.parse_args()

    base_dir = os.path.dirname(os.path.abspath(__file__))
    index_file = os.path.join(base_dir, "search_index.json")
    if not os.path.exists(index_file):
        index_file = os.path.join(base_dir, "chat_session_index.json")

    with open(index_file, "r", encoding="utf-8") as f:
        catalog = json.load(f)

    if args.list:
        print("\n📋 Последние 20 чатов в архиве:")
        print("-" * 75)
        for i, c in enumerate(catalog[:20], 1):
            pin = "📌 " if c.get("pinned") else ""
            msgs = c.get("msgs", c.get("message_count", 0))
            dt = c.get("date", c.get("inserted_at", "")[:10])
            print(f"{i:2d}. {pin}{c.get('title', 'Без названия')} [{dt}] ({msgs} сообщ.) | ID: {c.get('id')}")
        print("-" * 75)
        print("Используйте: python3 export_for_llm.py \"Название\" или python3 export_for_llm.py --id <ID>\n")
        return

    chat_id = args.id
    matched_chat = None

    if not chat_id:
        if not args.query:
            print("Укажите название чата для поиска или --list для просмотра.")
            sys.exit(1)
        q = args.query.lower().strip()
        matches = [c for c in catalog if q in c.get("title", "").lower() or q in c.get("search", "")]
        if not matches:
            print(f"❌ Чат по запросу '{args.query}' не найден.")
            sys.exit(1)
        matched_chat = matches[0]
        chat_id = matched_chat["id"]
        print(f"🎯 Найдено: \"{matched_chat.get('title')}\" ({matched_chat.get('msgs', 0)} сообщ., {matched_chat.get('date')})")
    else:
        for c in catalog:
            if c["id"] == chat_id:
                matched_chat = c
                break

    chat_file = os.path.join(base_dir, "chat_sessions", f"{chat_id}.json")
    if not os.path.exists(chat_file):
        print(f"❌ Файл диалога {chat_file} не найден.")
        sys.exit(1)

    with open(chat_file, "r", encoding="utf-8") as f:
        chat_data = json.load(f)

    prompt = generate_prompt(chat_data, include_thinking=args.thinking, max_messages=args.last)

    if args.output:
        with open(args.output, "w", encoding="utf-8") as f:
            f.write(prompt)
        print(f"💾 Контекст сохранен в файл: {args.output}")
    else:
        if not args.no_copy:
            copied = copy_to_clipboard(prompt)
            if copied:
                print("📋 ✅ УСПЕШНО СКОПИРОВАНО В БУФЕР ОБМЕНА macOS (Cmd+V)!")
                print("👉 Теперь просто откройте ChatGPT, Claude или Gemini и нажмите Вставить (Cmd+V).")
                print(f"📊 Объём: {len(prompt.split())} слов, ~{len(prompt)} символов.")
            else:
                print("⚠️ Не удалось скопировать в буфер. Вывод текста:\n")
                print(prompt)
        else:
            print(prompt)

if __name__ == "__main__":
    main()
