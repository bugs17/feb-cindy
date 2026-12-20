export function Petals() {
  const petals = [
    { left: "6%", delay: "0s", duration: "11s", small: false },
    { left: "14%", delay: "1.4s", duration: "13s", small: true },
    { left: "22%", delay: "3s", duration: "10s", small: false },
    { left: "30%", delay: "0.8s", duration: "14s", small: true },
    { left: "38%", delay: "2.2s", duration: "12s", small: false },
    { left: "46%", delay: "4s", duration: "15s", small: true },
    { left: "54%", delay: "1.1s", duration: "11.5s", small: false },
    { left: "62%", delay: "2.8s", duration: "13.5s", small: true },
    { left: "70%", delay: "0.4s", duration: "12.2s", small: false },
    { left: "78%", delay: "3.6s", duration: "14.4s", small: true },
    { left: "86%", delay: "1.8s", duration: "10.8s", small: false },
    { left: "92%", delay: "2.5s", duration: "13.2s", small: true },
  ];

  const hearts = [
    { left: "12%", delay: "2s", duration: "16s" },
    { left: "48%", delay: "5s", duration: "18s" },
    { left: "74%", delay: "3.2s", duration: "15s" },
    { left: "33%", delay: "7s", duration: "17s" },
  ];

  const sparks = [
    { left: "10%", delay: "0.6s", duration: "9s" },
    { left: "27%", delay: "2.1s", duration: "11s" },
    { left: "41%", delay: "4.4s", duration: "8.5s" },
    { left: "59%", delay: "1.3s", duration: "10s" },
    { left: "73%", delay: "3.7s", duration: "12s" },
    { left: "88%", delay: "0.2s", duration: "9.5s" },
  ];

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {petals.map((petal, index) => (
        <span
          key={`petal-${index}`}
          className={`petal ${index % 2 === 0 ? "alt" : ""}`}
          style={{
            left: petal.left,
            animationDelay: petal.delay,
            animationDuration: petal.duration,
            width: petal.small ? 8 : 12,
            height: petal.small ? 11 : 16,
          }}
        />
      ))}
      {hearts.map((heart, index) => (
        <span
          key={`heart-${index}`}
          className="heart-fall"
          style={{
            left: heart.left,
            animationDelay: heart.delay,
            animationDuration: heart.duration,
          }}
        />
      ))}
      {sparks.map((spark, index) => (
        <span
          key={`spark-${index}`}
          className="spark-dot"
          style={{
            left: spark.left,
            animationDelay: spark.delay,
            animationDuration: spark.duration,
          }}
        />
      ))}
    </div>
  );
}
