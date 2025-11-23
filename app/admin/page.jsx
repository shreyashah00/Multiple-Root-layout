export default async function AdminHome() {

  await new Promise((resolve) => setTimeout(resolve, 2000));

  return (
    <div className="p-8">

      <h1 className="text-2xl font-semibold mb-2">Admin Dashboard</h1>
      <p className="text-gray-600 mb-6">Quick overview of admin controls 🔧</p>

      <div className="p-5 bg-white border rounded-xl shadow-sm">
        <h2 className="text-lg font-medium">Admin Tools</h2>
        <p className="text-gray-500 mt-1">Manage system and users easily.</p>

      </div>
    </div>
  );
}
