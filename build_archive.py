import os
import sys
import json
import re
from datetime import datetime
from collections import Counter

MONTH_NAMES_RU = {
    "01": "01-Январь",
    "02": "02-Февраль",
    "03": "03-Март",
    "04": "04-Апрель",
    "05": "05-Май",
    "06": "06-Июнь",
    "07": "07-Июль",
    "08": "08-Август",
    "09": "09-Сентябрь",
    "10": "10-Октябрь",
    "11": "11-Ноябрь",
    "12": "12-Декабрь",
}

MONTH_RU_PROSE = {
    "01": "января", "02": "февраля", "03": "марта", "04": "апреля",
    "05": "мая", "06": "июня", "07": "июля", "08": "августа",
    "09": "сентября", "10": "октября", "11": "ноября", "12": "декабря"
}

def format_date_ru(iso_str):
    if not iso_str:
        return "Дата не указана"
    try:
        dt = datetime.fromisoformat(iso_str.replace("Z", "+00:00"))
        day = dt.day
        mon = MONTH_RU_PROSE.get(f"{dt.month:02d}", "")
        return f"{day} {mon} {dt.year}, {dt.strftime('%H:%M')}"
    except Exception:
        return iso_str[:10]

def sanitize_filename(name):
    clean = re.sub(r'[\\/*?:"<>|]', '', name or '')
    clean = clean.replace('\n', ' ').replace('\r', '').strip()
    return clean[:70] if clean else "Без_названия"

def main():
    print("🚀 Начало сборки архива DeepSeek...")
    base_dir = os.path.dirname(os.path.abspath(__file__))
    chat_sessions_dir = os.path.join(base_dir, "chat_sessions")
    vault_dir = os.path.join(base_dir, "markdown_vault")
    pinned_dir = os.path.join(vault_dir, "Pinned")
    
    os.makedirs(vault_dir, exist_ok=True)
    os.makedirs(pinned_dir, exist_ok=True)

    index_path = os.path.join(base_dir, "chat_session_index.json")
    if not os.path.exists(index_path):
        print("Ошибка: chat_session_index.json не найден!")
        sys.exit(1)

    with open(index_path, "r", encoding="utf-8") as f:
        index_data = json.load(f)

    # Sort index by inserted_at descending
    index_data.sort(key=lambda x: x.get("inserted_at", ""), reverse=True)

    print(f"Всего чатов в индексе: {len(index_data)}")

    search_index = []
    stats = {
        "total_chats": len(index_data),
        "total_messages": 0,
        "total_user_prompts": 0,
        "total_assistant_responses": 0,
        "total_files": 0,
        "chats_with_files": 0,
        "total_thinking_seconds": 0,
        "total_tokens_accumulated": 0,
        "pinned_count": 0,
        "by_year_month": Counter(),
        "by_day_of_week": Counter(),
        "by_hour": Counter(),
        "top_chats_by_messages": [],
        "top_chats_by_thinking": []
    }

    used_filenames = set()

    all_chats_catalog = []

    for idx, item in enumerate(index_data, 1):
        chat_id = item["id"]
        chat_title = (item.get("title") or "Без названия").strip()
        is_pinned = bool(item.get("pinned", False))
        inserted_at = item.get("inserted_at", "")
        updated_at = item.get("updated_at", "")
        
        chat_file = os.path.join(chat_sessions_dir, f"{chat_id}.json")
        if not os.path.exists(chat_file):
            continue

        with open(chat_file, "r", encoding="utf-8") as f:
            chat_data = json.load(f)

        messages = chat_data.get("messages", [])
        
        # Stats tracking
        if is_pinned:
            stats["pinned_count"] += 1

        if inserted_at:
            ym = inserted_at[:7]
            stats["by_year_month"][ym] += 1
            try:
                dt = datetime.fromisoformat(inserted_at.replace("Z", "+00:00"))
                stats["by_day_of_week"][dt.strftime("%A")] += 1
                stats["by_hour"][f"{dt.hour:02d}:00"] += 1
            except Exception:
                pass

        stats["total_messages"] += len(messages)

        # Parse messages
        parsed_messages = []
        user_texts = []
        assistant_texts = []
        chat_has_files = False
        chat_thinking_secs = 0
        chat_has_search = False
        chat_files_count = 0
        tokens_accumulated = 0

        for m in messages:
            role = m.get("role", "USER")
            m_time = m.get("inserted_at", "")
            tokens_accumulated = max(tokens_accumulated, m.get("accumulated_token_usage", 0) or 0)
            
            p_msg = {
                "id": m.get("id"),
                "role": role,
                "time": m_time,
                "time_formatted": format_date_ru(m_time),
                "text": "",
                "thinking": "",
                "thinking_secs": 0,
                "files": [],
                "searches": [],
                "opened_pages": [],
                "tips": []
            }

            for fr in m.get("fragments", []):
                ftype = fr.get("type")
                if ftype in ("REQUEST", "RESPONSE", "TEMPLATE_RESPONSE"):
                    content = fr.get("content", "")
                    p_msg["text"] += content
                    if role == "USER":
                        user_texts.append(content)
                        stats["total_user_prompts"] += 1
                    else:
                        assistant_texts.append(content)
                        stats["total_assistant_responses"] += 1
                elif ftype == "THINK":
                    t_content = fr.get("content", "")
                    t_secs = fr.get("elapsed_secs") or 0
                    p_msg["thinking"] = t_content
                    p_msg["thinking_secs"] = t_secs
                    chat_thinking_secs += t_secs
                    stats["total_thinking_seconds"] += t_secs
                elif ftype == "FILE":
                    chat_has_files = True
                    for fl in fr.get("files", []):
                        stats["total_files"] += 1
                        chat_files_count += 1
                        p_msg["files"].append({
                            "name": fl.get("file_name", "Файл"),
                            "size": fl.get("file_size", 0),
                            "export_path": fl.get("export_path", ""),
                            "is_image": fl.get("is_image", False),
                            "width": fl.get("width"),
                            "height": fl.get("height")
                        })
                elif ftype == "TOOL_SEARCH":
                    chat_has_search = True
                    p_msg["searches"].append({
                        "queries": fr.get("queries", []),
                        "results": fr.get("results", [])
                    })
                elif ftype == "TOOL_OPEN":
                    p_msg["opened_pages"].append({
                        "url": fr.get("url", ""),
                        "title": fr.get("title", ""),
                        "snippet": fr.get("snippet", ""),
                        "site_name": fr.get("site_name", "")
                    })
                elif ftype in ("TIP", "CONTENT_RISK"):
                    p_msg["tips"].append(fr.get("content", ""))

            parsed_messages.append(p_msg)

        if chat_has_files:
            stats["chats_with_files"] += 1
        stats["total_tokens_accumulated"] += tokens_accumulated

        # Folder structure by year / month
        year = inserted_at[:4] if inserted_at else "2026"
        month_num = inserted_at[5:7] if len(inserted_at) >= 7 else "00"
        month_folder_name = MONTH_NAMES_RU.get(month_num, f"{month_num}-Месяц")
        
        target_dir = os.path.join(vault_dir, year, month_folder_name)
        os.makedirs(target_dir, exist_ok=True)

        date_prefix = inserted_at[:10] if inserted_at else "unknown-date"
        safe_title = sanitize_filename(chat_title)
        filename_base = f"{date_prefix}_{safe_title}"
        
        filename = f"{filename_base}.md"
        dup_counter = 1
        while filename in used_filenames:
            filename = f"{filename_base}_{dup_counter}.md"
            dup_counter += 1
        used_filenames.add(filename)

        full_md_path = os.path.join(target_dir, filename)
        rel_md_path = os.path.relpath(full_md_path, vault_dir)

        # Generate LLM Context Prompt
        llm_context_prompt = []
        llm_context_prompt.append("Ты — продвинутый AI-ассистент. Ниже приведена полная история предыдущего диалога пользователя с DeepSeek.")
        llm_context_prompt.append("Пожалуйста, внимательно изучи этот контекст (поставленную задачу, ход обсуждения, принятые решения и текущее состояние).")
        llm_context_prompt.append("Будь готов продолжить беседу с этого места, отвечать на вопросы по ней или помогать в дальнейшей реализации проекта.")
        llm_context_prompt.append("")
        llm_context_prompt.append("=== ПАСПОРТ ДИАЛОГА ===")
        llm_context_prompt.append(f"Тема: {chat_title}")
        llm_context_prompt.append(f"Дата: {format_date_ru(inserted_at)}")
        llm_context_prompt.append(f"Всего сообщений: {len(parsed_messages)}")
        llm_context_prompt.append("")
        llm_context_prompt.append("=== ИСТОРИЯ ПЕРЕПИСКИ ===")
        
        for pm in parsed_messages:
            r_name = "ПОЛЬЗОВАТЕЛЬ" if pm["role"] == "USER" else "АССИСТЕНТ (DeepSeek)"
            llm_context_prompt.append(f"\n[{r_name} - {pm['time_formatted']}]:")
            if pm["files"]:
                for fl in pm["files"]:
                    sz_kb = round(fl['size'] / 1024, 1) if fl.get('size') else 0
                    llm_context_prompt.append(f"[Прикрепленный файл: {fl['name']} ({sz_kb} КБ)]")
            if pm["text"].strip():
                llm_context_prompt.append(pm["text"].strip())
        
        llm_context_prompt.append("\n=== КОНЕЦ ИСТОРИИ ДИАЛОГА ===")
        llm_context_prompt.append("Контекст передан. Напиши, что ты ознакомился с предысторией, кратко перечисли суть задачи и спроси пользователя, чем продолжить работу.")
        llm_prompt_text = "\n".join(llm_context_prompt)

        # Generate Markdown File Content
        safe_title_yaml = chat_title.replace('"', "'")
        md_lines = []
        md_lines.append("---")
        md_lines.append(f'id: "{chat_id}"')
        md_lines.append(f'title: "{safe_title_yaml}"')
        md_lines.append(f"date: \"{inserted_at}\"")
        md_lines.append(f"updated: \"{updated_at}\"")
        md_lines.append(f"messages: {len(parsed_messages)}")
        md_lines.append(f"pinned: {str(is_pinned).lower()}")
        md_lines.append(f"has_files: {str(chat_has_files).lower()}")
        md_lines.append(f"thinking_seconds: {round(chat_thinking_secs, 1)}")
        md_lines.append(f"tokens: {tokens_accumulated}")
        md_lines.append("tags:")
        md_lines.append("  - deepseek-archive")
        if is_pinned:
            md_lines.append("  - pinned")
        if chat_has_files:
            md_lines.append("  - has-attachments")
        md_lines.append(f"  - year-{year}")
        md_lines.append("---")
        md_lines.append("")
        
        # Header in MD
        pin_icon = "📌 " if is_pinned else ""
        md_lines.append(f"# {pin_icon}{chat_title}")
        md_lines.append("")
        md_lines.append(f"📅 **Дата создания:** {format_date_ru(inserted_at)}  ")
        md_lines.append(f"💬 **Сообщений:** {len(parsed_messages)} | ⏱ **Ход мыслей:** {round(chat_thinking_secs)} сек. | 🔢 **Токенов:** {tokens_accumulated:,}")
        md_lines.append("")

        # LLM Transfer Block
        md_lines.append("> [!TIP]")
        md_lines.append("> ### 🤖 Перенос этого диалога в другую нейросеть (ChatGPT / Claude / Gemini)")
        md_lines.append("> Чтобы новая нейросеть знала всю предысторию этого разговора, скопируйте текст из блока ниже и отправьте в неё первым сообщением:")
        md_lines.append(">")
        md_lines.append("> <details>")
        md_lines.append("> <summary><b>📋 Нажмите, чтобы развернуть готовый промпт для нейросети</b></summary>")
        md_lines.append(">")
        md_lines.append("> ```text")
        for p_line in llm_prompt_text.split("\n"):
            md_lines.append(f"> {p_line}")
        md_lines.append("> ```")
        md_lines.append("> </details>")
        md_lines.append("")
        md_lines.append("---")
        md_lines.append("")

        # Messages
        for pm in parsed_messages:
            role = pm["role"]
            t_str = pm["time_formatted"]
            
            if role == "USER":
                md_lines.append(f"### 👤 Пользователь  `{t_str}`")
                md_lines.append("")
                # Files
                if pm["files"]:
                    for fl in pm["files"]:
                        sz_kb = round(fl['size'] / 1024, 1) if fl.get('size') else 0
                        exp_path = fl.get("export_path")
                        if exp_path:
                            rel_to_base = os.path.relpath(base_dir, target_dir)
                            img_path = os.path.join(rel_to_base, exp_path)
                            if fl.get("is_image"):
                                md_lines.append(f"![{fl['name']}]({img_path})\n")
                            else:
                                md_lines.append(f"📎 **Вложение:** [{fl['name']} ({sz_kb} КБ)]({img_path})\n")
                        else:
                            md_lines.append(f"📎 **Вложение:** `{fl['name']}` ({sz_kb} КБ)\n")
                if pm["text"].strip():
                    md_lines.append(pm["text"].strip())
                md_lines.append("")
            else:
                md_lines.append(f"### 🤖 DeepSeek  `{t_str}`")
                md_lines.append("")
                # Thinking
                if pm["thinking"]:
                    sec_str = f" ({round(pm['thinking_secs'])} сек.)" if pm['thinking_secs'] else ""
                    md_lines.append(f"<details>")
                    md_lines.append(f"<summary>💭 <i>Ход мыслей{sec_str}</i></summary>\n")
                    md_lines.append(f"{pm['thinking'].strip()}\n")
                    md_lines.append(f"</details>\n")
                
                # Searches
                if pm["searches"]:
                    for s in pm["searches"]:
                        q_str = ", ".join(f"`{q}`" for q in s.get("queries", []))
                        md_lines.append(f"> 🔍 **Поиск в сети:** {q_str}")
                        for res in s.get("results", [])[:3]:
                            md_lines.append(f"> - [{res.get('title', 'Ссылка')}]({res.get('url', '#')}): {res.get('snippet', '')[:120]}...")
                        md_lines.append("")

                if pm["text"].strip():
                    md_lines.append(pm["text"].strip())
                md_lines.append("")
            
            md_lines.append("---")
            md_lines.append("")

        with open(full_md_path, "w", encoding="utf-8") as f:
            f.write("\n".join(md_lines))

        # If pinned, symlink or copy to Pinned folder
        if is_pinned:
            pinned_link = os.path.join(pinned_dir, filename)
            # Create a copy or write same content for simplicity
            with open(pinned_link, "w", encoding="utf-8") as f:
                f.write("\n".join(md_lines))

        # Add to search index
        first_prompt = user_texts[0] if user_texts else ""
        first_prompt_preview = first_prompt.replace("\n", " ").strip()[:140]
        
        # Build compact text representation for instant in-browser search
        search_blob = f"{chat_title} {' '.join(user_texts)} {' '.join(assistant_texts[:3])}"
        search_blob_clean = re.sub(r'\s+', ' ', search_blob).strip()[:1200].lower()

        search_index.append({
            "id": chat_id,
            "title": chat_title,
            "date": inserted_at[:10],
            "date_formatted": format_date_ru(inserted_at),
            "updated": updated_at[:10],
            "year": year,
            "month": f"{year}-{month_num}",
            "month_name": month_folder_name,
            "msgs": len(parsed_messages),
            "pinned": is_pinned,
            "has_files": chat_has_files,
            "files_count": chat_files_count,
            "has_thinking": chat_thinking_secs > 0,
            "thinking_secs": round(chat_thinking_secs),
            "has_search": chat_has_search,
            "preview": first_prompt_preview or chat_title,
            "md_path": rel_md_path,
            "search": search_blob_clean
        })

        all_chats_catalog.append({
            "title": chat_title,
            "date": inserted_at[:10],
            "msgs": len(parsed_messages),
            "pinned": is_pinned,
            "has_files": chat_has_files,
            "thinking_secs": round(chat_thinking_secs),
            "rel_path": rel_md_path,
            "year": year,
            "month_name": month_folder_name
        })

        if idx % 100 == 0 or idx == len(index_data):
            print(f"Обработано {idx}/{len(index_data)} чатов...")

    # Write search_index.json
    search_index_path = os.path.join(base_dir, "search_index.json")
    with open(search_index_path, "w", encoding="utf-8") as f:
        json.dump(search_index, f, ensure_ascii=False, indent=2)

    # Calculate Top chats
    stats["top_chats_by_messages"] = sorted(
        [{"id": c["id"], "title": c["title"], "msgs": c["msgs"], "date": c["date"]} for c in search_index],
        key=lambda x: x["msgs"], reverse=True
    )[:20]

    stats["top_chats_by_thinking"] = sorted(
        [{"id": c["id"], "title": c["title"], "thinking_secs": c["thinking_secs"], "date": c["date"]} for c in search_index if c["thinking_secs"] > 0],
        key=lambda x: x["thinking_secs"], reverse=True
    )[:20]

    # Convert Counters to sorted dicts
    stats["by_year_month"] = dict(sorted(stats["by_year_month"].items()))
    stats["by_hour"] = dict(sorted(stats["by_hour"].items()))
    stats["by_day_of_week"] = dict(stats["by_day_of_week"])

    stats_path = os.path.join(base_dir, "stats.json")
    with open(stats_path, "w", encoding="utf-8") as f:
        json.dump(stats, f, ensure_ascii=False, indent=2)

    # Generate master INDEX.md in markdown_vault
    index_md_path = os.path.join(vault_dir, "INDEX.md")
    with open(index_md_path, "w", encoding="utf-8") as f:
        f.write("# 📚 Архив диалогов DeepSeek\n\n")
        f.write(f"Архив сгенерирован: **{datetime.now().strftime('%d.%m.%Y %H:%M')}**  \n")
        f.write(f"Всего диалогов: **{stats['total_chats']}** | Сообщений: **{stats['total_messages']}** | Диалогов с файлами: **{stats['chats_with_files']}**  \n\n")
        
        f.write("## 📌 Закрепленные чаты\n\n")
        pinned_chats = [c for c in all_chats_catalog if c["pinned"]]
        for pc in pinned_chats:
            f.write(f"- [{pc['title']}]({pc['rel_path']}) — `{pc['date']}` ({pc['msgs']} сообщ.)\n")
        f.write("\n---\n\n")

        f.write("## 🏆 Топ самых подробных диалогов\n\n")
        top_10 = sorted(all_chats_catalog, key=lambda x: x["msgs"], reverse=True)[:10]
        for idx, tc in enumerate(top_10, 1):
            f.write(f"{idx}. [{tc['title']}]({tc['rel_path']}) — **{tc['msgs']} сообщений**, дата: `{tc['date']}`\n")
        f.write("\n---\n\n")

        f.write("## 📅 Каталог по годам и месяцам\n\n")
        # Group by year and month
        groups = {}
        for c in all_chats_catalog:
            key = f"{c['year']} / {c['month_name']}"
            if key not in groups:
                groups[key] = []
            groups[key].append(c)

        for key, chats in groups.items():
            f.write(f"### 📁 {key} ({len(chats)} чатов)\n\n")
            for c in chats:
                file_badge = " 📎" if c["has_files"] else ""
                f.write(f"- [{c['title']}]({c['rel_path']}){file_badge} — `{c['date']}` ({c['msgs']} сообщ.)\n")
            f.write("\n")

    print("\n✅ Сборка успешно завершена!")
    print(f"📁 Markdown Vault создан в: {vault_dir}")
    print(f"🔍 Поисковый индекс: {search_index_path}")
    print(f"📊 Статистика: {stats_path}")

if __name__ == "__main__":
    main()
