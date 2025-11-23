export default async function UserPage() {

  await new Promise((resolve) => setTimeout(resolve, 2000));

  return (
    <div className="p-8">

      <h1 className="text-2xl font-semibold mb-2">User Dashboard</h1>
      <p className="text-gray-600 mb-6">Welcome to your dashboard </p>

      <div className="p-5 bg-white rounded-xl shadow-sm border">
        <h2 className="text-lg font-medium">Your Info</h2>
        <p className="text-gray-500 mt-1">Basic details about your account.</p>

       

        <button className="mt-5 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
          Edit Profile
        </button>
      </div>
    </div>
  );
}
