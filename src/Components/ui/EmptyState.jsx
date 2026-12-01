const EmptyState = ({ title = "কোনো তথ্য নেই", text, children }) => (
  <div className="surface-card grid place-items-center gap-2 px-6 py-14 text-center">
    <div className="grid h-14 w-14 place-items-center rounded-2xl bg-rbc-accent/15 text-2xl">🪔</div>
    <p className="mt-2 font-semibold">{title}</p>
    {text && <p className="max-w-sm text-sm text-muted">{text}</p>}
    {children}
  </div>
);

export default EmptyState;
