function StatusIndicator({
  color = "#00D9FF",
  size = 8,
  pulse = true,
  glow = 12,
  label,
  className = "",
}) {
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <span
        className="relative inline-flex shrink-0"
        style={{
          width: size,
          height: size,
        }}
        aria-hidden="true"
      >
        {pulse && (
          <span
            className="absolute inline-flex h-full w-full
              rounded-full opacity-60 animate-ping
              motion-reduce:animate-none"
            style={{ backgroundColor: color }}
          />
        )}
        <span
          className="relative inline-flex h-full w-full rounded-full"
          style={{
            backgroundColor: color,
            boxShadow: `0 0 ${glow}px ${color}`,
          }}
        />
      </span>
      {label && <span>{label}</span>}
    </span>
  );
}

export default StatusIndicator;
