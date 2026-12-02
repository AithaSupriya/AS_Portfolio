export default function Image({ fill, priority, quality, style, ...props }) {
  const fillStyle = fill ? { position: "absolute", inset: 0, width: "100%", height: "100%" } : {};
  return <img {...props} fetchPriority={priority ? "high" : undefined} style={{ ...fillStyle, ...style }} />;
}
