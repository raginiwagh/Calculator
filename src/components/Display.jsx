export default function Display({ input, error }) {
  return (
    <div className="mb-2">
      <div className="bg-gray-200 rounded-lg p-3 text-right font-mono text-xl min-h-[3rem]">
        {input || "0"}
      </div>
      {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
    </div>
  );
}
