export default function Loading() {
  return (
    <div className="p-6 space-y-4 animate-pulse">
      
      <div className="h-6 w-40 bg-gray-300 rounded"></div>

      <div className="p-4 border rounded-lg space-y-3">
        <div className="h-4 w-32 bg-gray-300 rounded"></div>
        <div className="h-4 w-full bg-gray-200 rounded"></div>
        <div className="h-4 w-3/4 bg-gray-200 rounded"></div>
      </div>

      <div className="h-10 w-28 bg-gray-300 rounded"></div>

    </div>
  );
}
