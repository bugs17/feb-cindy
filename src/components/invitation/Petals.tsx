export function Petals() {
  const petals = [
    { left: "8%", delay: "0s", duration: "11s", small: false },
    { left: "18%", delay: "1.4s", duration: "13s", small: true },
    { left: "28%", delay: "3s", duration: "10s", small: false },
    { left: "42%", delay: "0.8s", duration: "14s", small: true },
    { left: "55%", delay: "2.2s", duration: "12s", small: false },
    { left: "66%", delay: "4s", duration: "15s", small: true },
    { left: "76%", delay: "1.1s", duration: "11.5s", small: false },
    { left: "88%", delay: "2.8s", duration: "13.5s", small: true },
  ];

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {petals.map((petal, index) => (
        <span
          key={index}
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
    </div>
  );
}
