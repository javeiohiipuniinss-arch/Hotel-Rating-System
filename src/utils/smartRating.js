/**
 * SmartStay Rating Engine Utility
 * --------------------------------
 * Implements a transparent, weighted multi-category rating & analytics system.
 * Designed so it can later be extended with backend sentiment analysis / ML pipelines
 * without changing UI component contracts.
 */

export const RATING_CATEGORIES = [
  { key: 'cleanliness', label: 'Cleanliness', weight: 0.25, color: '#0D9488' },
  { key: 'service', label: 'Staff Service', weight: 0.20, color: '#0B1D39' },
  { key: 'location', label: 'Location', weight: 0.20, color: '#1E40AF' },
  { key: 'facilities', label: 'Facilities', weight: 0.15, color: '#D97706' },
  { key: 'value', label: 'Value for Money', weight: 0.20, color: '#059669' },
];

export const roundTo = (num, decimals = 1) => {
  const factor = Math.pow(10, decimals);
  return Math.round((Number(num) || 0) * factor) / factor;
};

/**
 * Computes SmartScore (0–5) from a single review's overall + category scores.
 */
export const computeReviewSmartScore = (review) => {
  const weightedCategories = RATING_CATEGORIES.reduce((acc, cat) => {
    const val = Number(review.categories?.[cat.key] ?? review.overall ?? 0);
    return acc + val * cat.weight;
  }, 0);

  const overall = Number(review.overall ?? weightedCategories);
  return roundTo(overall * 0.35 + weightedCategories * 0.65, 2);
};

/**
 * Computes complete hotel rating analytics from its submitted reviews.
 */
export const calculateHotelAnalytics = (reviews = []) => {
  const totalReviews = reviews.length;

  if (totalReviews === 0) {
    return {
      totalReviews: 0,
      overallRating: 0,
      smartScore: 0,
      smartIndex: 0,
      tierLabel: 'No Reviews Yet',
      categoryScores: RATING_CATEGORIES.map((c) => ({
        ...c,
        score: 0,
      })),
      distribution: [5, 4, 3, 2, 1].map((star) => ({
        star,
        label: `${star} Star`,
        count: 0,
        percentage: 0,
      })),
      sentimentStats: {
        positiveCount: 0,
        neutralCount: 0,
        negativeCount: 0,
        positivePct: 0,
        neutralPct: 0,
        negativePct: 0,
      },
    };
  }

  let overallSum = 0;
  const catSums = {
    cleanliness: 0,
    service: 0,
    location: 0,
    facilities: 0,
    value: 0,
  };
  const starCounts = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };

  let positiveCount = 0;
  let neutralCount = 0;
  let negativeCount = 0;

  reviews.forEach((rev) => {
    const overall = Number(rev.overall) || 0;
    overallSum += overall;

    const roundedStar = Math.min(5, Math.max(1, Math.round(overall)));
    starCounts[roundedStar] += 1;

    if (overall >= 4) {
      positiveCount += 1;
    } else if (overall >= 3) {
      neutralCount += 1;
    } else {
      negativeCount += 1;
    }

    RATING_CATEGORIES.forEach((cat) => {
      catSums[cat.key] += Number(rev.categories?.[cat.key] ?? overall);
    });
  });

  const overallRating = roundTo(overallSum / totalReviews, 1);

  const categoryScores = RATING_CATEGORIES.map((cat) => ({
    ...cat,
    score: roundTo(catSums[cat.key] / totalReviews, 1),
  }));

  const weightedCategoryAvg = categoryScores.reduce(
    (sum, cat) => sum + cat.score * cat.weight,
    0
  );

  // SmartScore blends explicit overall star ratings (35%) with weighted category performance (65%)
  const smartScore = roundTo(overallRating * 0.35 + weightedCategoryAvg * 0.65, 2);
  const smartIndex = Math.round((smartScore / 5) * 100);

  let tierLabel = 'Good';
  if (smartScore >= 4.6) tierLabel = 'Exceptional';
  else if (smartScore >= 4.2) tierLabel = 'Luxury Verified';
  else if (smartScore >= 3.8) tierLabel = 'Very Good';
  else if (smartScore < 3.0) tierLabel = 'Needs Attention';

  const distribution = [5, 4, 3, 2, 1].map((star) => ({
    star,
    label: `${star} Star`,
    count: starCounts[star],
    percentage: Math.round((starCounts[star] / totalReviews) * 100),
  }));

  const positivePct = Math.round((positiveCount / totalReviews) * 100);
  const neutralPct = Math.round((neutralCount / totalReviews) * 100);
  const negativePct = Math.max(0, 100 - positivePct - neutralPct);

  return {
    totalReviews,
    overallRating,
    smartScore: roundTo(smartScore, 1),
    smartScoreExact: smartScore,
    smartIndex,
    tierLabel,
    categoryScores,
    distribution,
    sentimentStats: {
      positiveCount,
      neutralCount,
      negativeCount,
      positivePct,
      neutralPct,
      negativePct,
    },
  };
};
