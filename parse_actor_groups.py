from __future__ import annotations

import json
import re
from pathlib import Path


TEXT_PATH = Path("actor-good.txt")

FACTIONS = ["猫", "天堂口", "极道", "涡城", "玉城", "生肖", "神兽", "其他"]
ZODIAC_PREFIXES = (
    "天龙",
    "天羊",
    "天鼠",
    "天牛",
    "天虎",
    "天兔",
    "天蛇",
    "天马",
    "天猴",
    "天鸡",
    "天狗",
    "天猪",
    "地鼠",
    "地牛",
    "地虎",
    "地兔",
    "地阴龙",
    "地蛇",
    "地马",
    "地羊",
    "地猴",
    "地鸡",
    "地狗",
    "地猪",
)


def is_header_line(line: str) -> bool:
    return (
        "（" in line
        or "【" in line
        or line.startswith(ZODIAC_PREFIXES)
        or line.startswith("神兽-")
    )


def split_records(text: str) -> list[dict]:
    lines = [line.strip() for line in text.replace("\r", "").split("\n")]
    records: list[dict] = []
    current: dict | None = None
    section: str | None = None

    for raw_line in lines:
      line = raw_line.strip()
      if not line:
          continue
      if line in {"人物", "涡城", "玉城"}:
          section = line
          continue

      if is_header_line(line):
          if line.startswith(ZODIAC_PREFIXES) or line.startswith("神兽-"):
              section = None
          current = {"header": line, "lines": [], "section": section}
          records.append(current)
          continue

      if section in {"涡城", "玉城"} and current is None:
          current = {"header": line, "lines": [], "section": section}
          records.append(current)
          continue

      if current is not None:
          current["lines"].append(line)

    return records


def cleanup_records(records: list[dict]) -> list[dict]:
    cleaned: list[dict] = []
    current: dict | None = None

    for rec in records:
        header = rec["header"]

        # Merge ability-only fragments back into the previous zodiac/beast block.
        if current and not is_header_line(header):
            current["lines"].append(header)
            current["lines"].extend(rec["lines"])
            continue

        current = {"header": header, "lines": list(rec["lines"]), "section": rec["section"]}
        cleaned.append(current)

    return cleaned


def extract_name(header: str) -> str:
    header = re.sub(r"（.*?）", "", header)
    header = re.sub(r"【.*?】", "", header)
    parts = [part for part in header.split("-") if part and part not in {"首领", "副首领", "阴魂管理局"}]
    if not parts:
        return header.strip()
    return parts[-1].strip()


def extract_tags(header: str, section: str | None) -> list[str]:
    tags: list[str] = []
    for faction in ["猫", "天堂口", "极道", "涡城", "玉城"]:
        if faction in header or section == faction:
            tags.append(faction)
    if header.startswith(ZODIAC_PREFIXES):
        tags.append("生肖")
    if header.startswith("神兽-"):
        tags.append("神兽")
    if not tags:
        tags.append("其他")
    return list(dict.fromkeys(tags))


def extract_status(header: str) -> str | None:
    if "已死" in header:
        return "已死"
    if "回响者" in header:
        return "回响者"
    if "清香者" in header:
        return "清香者"
    return None


def extract_primary(lines: list[str], prefix: str) -> str | None:
    for line in lines:
        if line.startswith(prefix):
            return line.removeprefix(prefix).strip()
    return None


def summarize(lines: list[str]) -> str:
    if not lines:
        return "资料暂缺。"
    joined = " ".join(lines[:3])
    return joined[:140]


def to_cards(records: list[dict]) -> list[dict]:
    cards = []
    for rec in records:
        cards.append(
            {
                "name": extract_name(rec["header"]),
                "header": rec["header"],
                "tags": extract_tags(rec["header"], rec["section"]),
                "status": extract_status(rec["header"]),
                "power": extract_primary(rec["lines"], "回响：") or extract_primary(rec["lines"], "清香："),
                "trigger": extract_primary(rec["lines"], "契机："),
                "summary": summarize(rec["lines"]),
            }
        )
    return cards


def main() -> None:
    text = TEXT_PATH.read_text(encoding="utf-8")
    records = cleanup_records(split_records(text))
    cards = to_cards(records)
    grouped = {faction: [] for faction in FACTIONS}
    for card in cards:
        for tag in card["tags"]:
            grouped[tag].append(card)
    print(json.dumps(grouped, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
