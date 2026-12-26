// Очистка пользовательского ввода (sanitize-html — серверный аналог DOMPurify)
const sanitizeHtml = require("sanitize-html");

// SECURITY=off — режим «до защиты» для демонстрации XSS
const SECURE = process.env.SECURITY !== "off";

// В отзыве оставляем только простое форматирование, без атрибутов (иначе onerror и javascript:)
const REVIEW_RULES = { allowedTags: ["b", "i", "em", "strong", "br"], allowedAttributes: {} };
// Имя — только текст
const PLAIN_RULES = { allowedTags: [], allowedAttributes: {} };

const cleanReview = (s) => sanitizeHtml(String(s ?? ""), REVIEW_RULES).trim();
const cleanPlain = (s) => sanitizeHtml(String(s ?? ""), PLAIN_RULES).trim();

module.exports = { SECURE, cleanReview, cleanPlain };
