export default function CuteCard({ as: Tag = "section", children, className = "", ...props }) {
  return (
    <Tag
      className={`rounded-lg bg-white/90 p-5 shadow-soft ring-1 ring-ink/5 ${className}`}
      {...props}
    >
      {children}
    </Tag>
  );
}
