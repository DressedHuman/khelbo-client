'use client';

import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api';
import { useAuth } from '@/lib/useAuth';
import { useAction } from '@/lib/useAction';
import { formatDate } from '@/lib/format';
import { Loading, ErrorMessage, Empty } from './States';

function ReviewForm({ turfId, review, onDone }) {
  const save = useAction(onDone);

  const handleSubmit = (e) => {
    e.preventDefault();
    const { rating, comment } = Object.fromEntries(new FormData(e.target));
    save.mutate({
      path: `/reviews/${review ? review._id : turfId}`,
      method: review ? 'PUT' : 'POST',
      body: { rating: Number(rating), comment },
      message: 'Review saved',
    });
  };

  return (
    <form onSubmit={handleSubmit} className="card mb-4 space-y-3 p-4">
      <select name="rating" aria-label="Rating" defaultValue={review?.rating || 5} className="input">
        {[5, 4, 3, 2, 1].map((n) => (
          <option key={n} value={n}>
            {n} out of 5
          </option>
        ))}
      </select>
      <textarea
        name="comment"
        aria-label="Comment"
        placeholder="How was the turf?"
        defaultValue={review?.comment}
        required
        minLength={3}
        maxLength={500}
        className="input"
      />
      <button disabled={save.isPending} className="btn">
        Save review
      </button>
    </form>
  );
}

export default function Reviews({ turfId }) {
  const [editing, setEditing] = useState(false);
  const { user } = useAuth();
  const remove = useAction();
  const {
    data: reviews,
    isPending,
    error,
  } = useQuery({ queryKey: ['reviews', turfId], queryFn: () => api(`/reviews/${turfId}`) });

  if (isPending) return <Loading />;
  if (error) return <ErrorMessage error={error} />;

  const myReview = reviews.find((review) => review.player?._id === user?._id);
  const showForm = user?.role === 'player' && (!myReview || editing);

  return (
    <section>
      <h2 className="mb-4 text-3xl">Reviews</h2>
      {showForm && (
        <ReviewForm turfId={turfId} review={myReview} onDone={() => setEditing(false)} />
      )}
      {reviews.length === 0 && <Empty>No reviews yet.</Empty>}

      <ul className="space-y-4">
        {reviews.map((review) => (
          <li key={review._id} className="card p-4">
            <p className="font-semibold">
              {review.player?.name}, {review.rating} out of 5
            </p>
            <p className="text-sm text-muted">{formatDate(review.createdAt)}</p>
            <p className="mt-2">{review.comment}</p>
            {review === myReview && user.role === 'player' && (
              <div className="mt-3 flex gap-2">
                <button className="btn-small" onClick={() => setEditing(!editing)}>
                  {editing ? 'Close' : 'Edit'}
                </button>
                <button
                  className="btn-small"
                  onClick={() =>
                    remove.mutate({
                      path: `/reviews/${review._id}`,
                      method: 'DELETE',
                      message: 'Review deleted',
                    })
                  }
                >
                  Delete
                </button>
              </div>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
