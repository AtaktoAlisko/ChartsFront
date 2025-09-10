// Largest-Triangle-Three-Buckets (LTTB) downsampling for readability
// input: array of points with numeric x index and y value; we will map from arbitrary shape via accessors

export function downsampleLTTB(
  points,
  threshold,
  getX = (p, i) => i,
  getY = (p) => p.value
) {
  if (!Array.isArray(points) || points.length <= threshold || threshold <= 0) {
    return points || [];
  }

  const dataLength = points.length;
  const sampled = [];
  const bucketSize = (dataLength - 2) / (threshold - 2);

  let a = 0;
  sampled.push(points[a]);

  for (let i = 0; i < threshold - 2; i++) {
    const rangeStart = Math.floor((i + 1) * bucketSize) + 1;
    const rangeEnd = Math.floor((i + 2) * bucketSize) + 1;
    const rangeEndClamped = Math.min(rangeEnd, dataLength);

    // Calculate average for next bucket
    let avgX = 0;
    let avgY = 0;
    const avgRangeStart = rangeStart;
    const avgRangeEnd = rangeEndClamped;
    const avgRangeLength = avgRangeEnd - avgRangeStart;

    for (let j = avgRangeStart; j < avgRangeEnd; j++) {
      avgX += getX(points[j], j);
      avgY += getY(points[j], j);
    }
    avgX /= avgRangeLength || 1;
    avgY /= avgRangeLength || 1;

    // Range for this bucket
    const rangeOffs = Math.floor(i * bucketSize) + 1;
    const rangeTo = Math.floor((i + 1) * bucketSize) + 1;

    // Point a
    const pointA = points[a];
    const ax = getX(pointA, a);
    const ay = getY(pointA, a);

    let maxArea = -1;
    let maxAreaPointIndex = -1;

    for (let j = rangeOffs; j < rangeTo; j++) {
      const px = getX(points[j], j);
      const py = getY(points[j], j);

      // Triangle area
      const area =
        Math.abs((ax - avgX) * (py - ay) - (ax - px) * (avgY - ay)) * 0.5;

      if (area > maxArea) {
        maxArea = area;
        maxAreaPointIndex = j;
      }
    }

    const chosen =
      points[maxAreaPointIndex >= 0 ? maxAreaPointIndex : rangeOffs];
    sampled.push(chosen);
    a = maxAreaPointIndex >= 0 ? maxAreaPointIndex : rangeOffs;
  }

  sampled.push(points[dataLength - 1]);
  return sampled;
}
