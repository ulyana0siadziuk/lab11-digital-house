// Проверяем, что типичные XSS-нагрузки вычищаются, а безопасное форматирование остаётся
const { describe, it } = require("node:test");
const assert = require("node:assert/strict");
const { cleanReview, cleanPlain } = require("../src/utils/sanitize");

describe("очистка отзыва", () => {
  it("вырезает script и обработчик onerror", () => {
    const dirty =
      'Отличный курс! <img src=x onerror="alert(1)"><script>alert("XSS PoC")</script>';
    const clean = cleanReview(dirty);
    assert.equal(clean.includes("<script"), false);
    assert.equal(clean.includes("onerror"), false);
    assert.equal(clean.includes("<img"), false);
    assert.match(clean, /Отличный курс!/);
  });

  it("сохраняет разрешённые теги без атрибутов", () => {
    assert.equal(cleanReview("Текст <b>жирный</b> и <i>курсив</i>"), "Текст <b>жирный</b> и <i>курсив</i>");
    assert.equal(cleanReview('<b onclick="alert(1)">x</b>'), "<b>x</b>");
  });

  it("имя автора оставляет только текст", () => {
    assert.equal(cleanPlain('<img src=x onerror=alert(1)>Анна'), "Анна");
  });
});
