export default function(random) {
  const x = random() - 0.5;
  return (x === 0 ? -0.5 : x) * 1e-6;
}
