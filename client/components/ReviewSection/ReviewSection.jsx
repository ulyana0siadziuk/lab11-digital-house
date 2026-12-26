import { useEffect, useState } from "react";
import PropTypes from "prop-types";
import { Button, Form } from "react-bootstrap";
import { apiUrl } from "@/lib/api.js";
import styles from "./ReviewSection.module.css";

// Отзывы в окне быстрого просмотра: список + форма (вектор XSS по варианту 3)
function ReviewSection({ productId }) {
  const [reviews, setReviews] = useState([]);
  const [author, setAuthor] = useState("");
  const [text, setText] = useState("");
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  const load = async () => {
    const res = await fetch(apiUrl(`/api/products/${productId}/reviews`));
    if (!res.ok) {
      setError("Не удалось загрузить отзывы");
      return;
    }
    setReviews(await res.json());
  };

  useEffect(() => {
    load();
    // перечитываем список при смене товара
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [productId]);

  const onSubmit = async (event) => {
    event.preventDefault();
    setPending(true);
    setError("");
    try {
      const res = await fetch(apiUrl(`/api/products/${productId}/reviews`), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ author, text }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.message || "Не удалось сохранить отзыв");
        return;
      }
      setAuthor("");
      setText("");
      await load();
    } catch {
      setError("Сервер отзывов недоступен");
    } finally {
      setPending(false);
    }
  };

  return (
    <section className={styles.wrap} aria-labelledby="reviews-heading">
      <h3 id="reviews-heading" className={styles.heading}>
        Отзывы о товаре
      </h3>

      {reviews.length === 0 ? (
        <p className={styles.empty}>Пока нет отзывов — будьте первым.</p>
      ) : (
        <ul className={styles.list}>
          {reviews.map((review) => (
            <li key={review._id} className={styles.item}>
              <p className={styles.author}>{review.author}</p>
              {/* Текст может содержать b/i/br. До защиты сервер отдавал сырой HTML — отсюда XSS.
                  После защиты опасные теги уже вырезаны на сервере. */}
              <div
                className={styles.text}
                dangerouslySetInnerHTML={{ __html: review.text }}
              />
            </li>
          ))}
        </ul>
      )}

      <Form onSubmit={onSubmit} className={styles.form}>
        <Form.Group className="mb-2" controlId="review-author">
          <Form.Label>Ваше имя</Form.Label>
          <Form.Control
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            maxLength={80}
            required
          />
        </Form.Group>
        <Form.Group className="mb-2" controlId="review-text">
          <Form.Label>Отзыв о товаре</Form.Label>
          <Form.Control
            as="textarea"
            rows={3}
            value={text}
            onChange={(e) => setText(e.target.value)}
            maxLength={1000}
            required
          />
        </Form.Group>
        {error ? (
          <p className={styles.error} role="alert">
            {error}
          </p>
        ) : null}
        <Button type="submit" variant="primary" disabled={pending}>
          {pending ? "Отправка…" : "Оставить отзыв"}
        </Button>
      </Form>
    </section>
  );
}

ReviewSection.propTypes = {
  productId: PropTypes.string.isRequired,
};

export default ReviewSection;
