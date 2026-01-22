export function Skeleton({ className = "", width = "w-full", height = "h-12" }) {
  return (
    <div
      className={`${width} ${height} bg-gray-300 rounded-lg animate-pulse ${className}`}
    ></div>
  );
}
