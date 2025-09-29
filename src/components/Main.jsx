export function Main({ name, text }) {
  return (
    <>
      <h2 className="text-2xl font-semibold mb-4">{name}</h2>
      <p className="text-gray-700">{text}</p>
    </>
  );
}