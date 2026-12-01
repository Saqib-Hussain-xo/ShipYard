interface ReviewItem {
  id: string;
  author: string;
  role: string;
  rating: number;
  date: string;
  comment: string;
}

const REVIEWS_BY_PRODUCT: Record<string, ReviewItem[]> = {
  "wave-runner": [
    {
      id: "wr-1",
      author: "Aarav M.",
      role: "Marathoner",
      rating: 5,
      date: "2 weeks ago",
      comment:
        "Put 120 km on these in three weeks. Responsive rebound on tempo days and zero heel slip on wet pavement.",
    },
    {
      id: "wr-2",
      author: "Maya K.",
      role: "Daily Runner",
      rating: 5,
      date: "1 month ago",
      comment:
        "Lightweight upper breathes really well in humid mornings. Easily my favorite daily trainer this year.",
    },
  ],
  "pulse-buds": [
    {
      id: "pb-1",
      author: "Rohan S.",
      role: "Software Engineer",
      rating: 5,
      date: "1 week ago",
      comment:
        "Multipoint switching between my laptop and phone is seamless, and ANC cuts out open-office chatter completely.",
    },
    {
      id: "pb-2",
      author: "Elena T.",
      role: "Frequent Flyer",
      rating: 4,
      date: "3 weeks ago",
      comment:
        "Battery easily lasted a full transatlantic trip with case top-ups. Comfortable even after 4 hours.",
    },
  ],
};

const DEFAULT_REVIEWS: ReviewItem[] = [
  {
    id: "def-1",
    author: "Kabir R.",
    role: "Verified Buyer",
    rating: 5,
    date: "2 weeks ago",
    comment:
      "Build quality feels rock solid right out of the box. Everything works as specified with zero fuss.",
  },
  {
    id: "def-2",
    author: "Nadia P.",
    role: "Verified Buyer",
    rating: 5,
    date: "1 month ago",
    comment:
      "Thoughtful materials and compact form factor. Worth every dollar for daily carry.",
  },
];

const RATING_BREAKDOWN = [
  { stars: 5, percent: 82 },
  { stars: 4, percent: 13 },
  { stars: 3, percent: 4 },
  { stars: 2, percent: 1 },
  { stars: 1, percent: 0 },
];

export default function Reviews({ productId }: { productId: string }) {
  const items = REVIEWS_BY_PRODUCT[productId] ?? DEFAULT_REVIEWS;

  return (
    <section className="reviews-section" aria-labelledby="reviews-heading">
      <div className="reviews-header">
        <div>
          <h2 id="reviews-heading" className="reviews-title">
            Customer Reviews
          </h2>
          <p className="reviews-subtitle">
            Verified feedback from builders, runners, and explorers
          </p>
        </div>
        <div className="reviews-score" aria-label="Average rating 4.8 out of 5">
          <span className="reviews-score-num">4.8</span>
          <span className="reviews-stars" aria-hidden="true">
            ★★★★★
          </span>
          <span className="reviews-total">Based on 48 reviews</span>
        </div>
      </div>

      <div className="reviews-breakdown" aria-label="Rating distribution">
        {RATING_BREAKDOWN.map((row) => (
          <div key={row.stars} className="rating-row">
            <span className="rating-label">{row.stars} ★</span>
            <div className="rating-track">
              <div
                className="rating-fill"
                style={{ width: `${row.percent}%` }}
              />
            </div>
            <span className="rating-pct">{row.percent}%</span>
          </div>
        ))}
      </div>

      <ul className="reviews-list">
        {items.map((review) => (
          <li key={review.id} className="review-card">
            <div className="review-top">
              <div>
                <span className="review-author">{review.author}</span>
                <span className="review-role"> · {review.role}</span>
              </div>
              <span className="review-date">{review.date}</span>
            </div>
            <p
              className="review-stars"
              aria-label={`Rated ${review.rating} out of 5`}
            >
              {"★".repeat(review.rating)}
              {"☆".repeat(5 - review.rating)}
            </p>
            <p className="review-comment">{review.comment}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
