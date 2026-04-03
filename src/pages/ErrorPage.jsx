export default function NotFoundPage() {
  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gray-100">
      <h1 className="text-4xl font-bold text-red-600 mb-4">
        404 - Page Not Found
      </h1>
      <a
        href="/"
        className="px-3 py-1 bg-black text-xs text-white rounded-full hover:bg-gray-700"
      >
        Go Home
      </a>
    </div>
  );
}
