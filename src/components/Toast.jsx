import { useCart } from "../context/CartContext";

export default function Toast() {
  const { toast } = useCart();

  if (!toast) return null;

  return (
    <div
      key={toast.id}
      className={`cartnoti show ${toast.variant || ""}`}
      role="status"
      aria-live="polite"
    >
      <i className={toast.icon} />
      <span>{toast.message}</span>
    </div>
  );
}
