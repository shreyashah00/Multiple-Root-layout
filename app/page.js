import Link from "next/link";

export default function Home() {
  return (
    <main className="p-10">
      <h1 className="text-2xl font-bold mb-5">Welcome</h1>

      <div className="flex flex-col gap-4">
        <Link
          href="/user"
          className="px-4 py-2 bg-blue-600 text-white rounded"
        >
          Go to User
        </Link>

        <Link
          href="/admin"
          className="px-4 py-2 bg-green-600 text-white rounded"
        >
          Go to Admin
        </Link>
      </div>
    </main>
  );
}
