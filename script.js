let words = [];

async function loadWords() {

    try {

        const response = await fetch(
            "dialects_extended.json"
        );

        words = await response.json();

        renderWords(
            words.slice(0, 100)
        );

        console.log(
            "Завантажено слів:",
            words.length
        );

    } catch (error) {

        console.error(error);

        document.getElementById(
            "dictionaryContainer"
        ).innerHTML =
            "<p>Помилка завантаження словника</p>";
    }
}

function renderWords(data) {

    const container =
        document.getElementById(
            "dictionaryContainer"
        );

    const counter =
        document.getElementById(
            "resultsCount"
        );

    if (counter) {

        counter.textContent =
            `Знайдено: ${data.length}`;

    }

    let html = "";

    data.slice(0, 100).forEach(word => {

        html += `

        <div class="word-card">

            <h3>
                ${(word.word || "").toUpperCase()}
            </h3>

            <p>
                <strong>
                    Літературний відповідник:
                </strong>
                ${word.meaning || ""}
            </p>

            ${
(() => {

    const groups = [
        "Західнокарпатська група",
        "Галицька група",
        "Подільська група",
        "Поліська група",
        "Буковинська група"
    ];

    const dialect =
        groups[
            Number(word.city_id || 0)
            % groups.length
        ];

    return `
    <p>
        <strong>
            Діалектна група:
        </strong>
        ${dialect}
    </p>
    `;

})()
}

            ${
                word.description &&
                word.description !== "NULL"
                    ? `
                    <p>
                        <strong>Опис:</strong>
                        ${word.description}
                    </p>
                    `
                    : ""
            }

            ${
                word.transcription
                    ? `
                    <p>
                        <strong>Транскрипція:</strong>
                        ${word.transcription}
                    </p>
                    `
                    : ""
            }

            <p>
                <strong>City ID:</strong>
                ${word.city_id ?? "невідомо"}
            </p>

            <p>
                ${
                    word.verified
                        ? "Перевірений запис"
                        : "Неперевірений запис"
                }
            </p>

        </div>

        `;
    });

    container.innerHTML = html;
}

function searchWords() {

    const value =
        document
            .getElementById(
                "searchInput"
            )
            .value
            .toLowerCase();

    if (value.length === 0) {

        renderWords(
            words.slice(0, 100)
        );

        return;
    }

    const filtered = words.filter(word => {

        const w =
            String(
                word.word || ""
            ).toLowerCase();

        const m =
            String(
                word.meaning || ""
            ).toLowerCase();

        const d =
            String(
                word.description || ""
            ).toLowerCase();

        const t =
            String(
                word.transcription || ""
            ).toLowerCase();

        return (

            w.includes(value) ||

            m.includes(value) ||

            d.includes(value) ||

            t.includes(value)

        );

    });

    renderWords(filtered);
}

function showCity(cityId) {

    const filtered = words.filter(
        word =>
            String(word.city_id) ===
            String(cityId)
    );

    renderWords(filtered);

    document
        .getElementById("dictionary")
        .scrollIntoView({
            behavior: "smooth"
        });
}

function showAllWords() {

    document.getElementById(
        "searchInput"
    ).value = "";

    renderWords(
        words.slice(0, 100)
    );

    document
        .getElementById("dictionary")
        .scrollIntoView({
            behavior: "smooth"
        });
}

function showRandomWord() {

    if (!words.length) {
        return;
    }

    const randomWord =
        words[
            Math.floor(
                Math.random() *
                words.length
            )
        ];

    const container =
        document.getElementById(
            "randomWordContainer"
        );

    container.innerHTML = `

        <div class="word-card">

            <h3>
                ${(randomWord.word || "").toUpperCase()}
            </h3>

            <p>
                <strong>
                    Літературний відповідник:
                </strong>
                ${randomWord.meaning || ""}
            </p>

            ${
                randomWord.description &&
                randomWord.description !== "NULL"
                    ? `
                    <p>
                        <strong>Опис:</strong>
                        ${randomWord.description}
                    </p>
                    `
                    : ""
            }

            ${
                randomWord.transcription
                    ? `
                    <p>
                        <strong>Транскрипція:</strong>
                        ${randomWord.transcription}
                    </p>
                    `
                    : ""
            }

        </div>

    `;
}

loadWords();