import json
import re

with open(
    "dialects.json",
    "r",
    encoding="utf-8"
) as f:
    data = json.load(f)

new_data = []

for item in data:

    description = item.get("description") or ""

    description = re.sub(
        r"<[^>]+>",
        "",
        description
    ).strip()

    new_data.append({

        "word":
            item.get(
                "filtered_name",
                ""
            ),

        "meaning":
            item.get(
                "official_word_name",
                ""
            ),

        "description":
            description,

        "transcription":
            item.get(
                "transcription",
                ""
            ),

        "verified":
            item.get(
                "verified",
                False
            ),

        "city_id":
            item.get(
                "city_id",
                None
            )

    })

with open(
    "dialects_extended.json",
    "w",
    encoding="utf-8"
) as f:

    json.dump(
        new_data,
        f,
        ensure_ascii=False,
        indent=2
    )

print(
    "Створено записів:",
    len(new_data)
)