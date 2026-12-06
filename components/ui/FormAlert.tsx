export default function FormAlert({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <div
      role="alert"
      className="rounded-xl bg-danger-soft px-4 py-3 text-body-sm text-danger"
    >
      {message}
    </div>
  );
}