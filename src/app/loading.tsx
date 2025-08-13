export default function Loading() {
  return (
    <main>
      <div className="p-6 animate-pulse flex flex-col gap-4">
        <h1 className="text-2xl font-bold mb-4 bg-gray-300 h-6 w-1/2 rounded"></h1>
        <p className="mb-4 bg-gray-200 h-4 w-2/3 rounded"></p>
        <div className="bg-gray-200 h-10 w-32 rounded"></div>
      </div>
    </main>
  );
}