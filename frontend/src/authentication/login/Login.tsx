export default function Login() {
  return (
    <div className="h-screen w-full bg-blue-900 flex items-center justify-center">
      <form className="bg-gray-400 flex items-center justify-center flex-col p-4 rounded gap-3 w-80">
        <h3 className="text-lg font-bold">Login</h3>

        <div className="flex flex-col gap-3 w-full">
          <input
            type="email"
            placeholder="Email"
            className="border border-gray-600 px-2 py-1 rounded text-sm"
            name="email"
          />

          <input
            type="password"
            placeholder="Password"
            className="border border-gray-600 px-2 py-1 rounded text-sm"
            name="password"
          />

          <button
            type="submit"
            className="bg-green-500 hover:bg-green-600 rounded text-sm py-2 text-white disabled:opacity-50"
          >
            Login
          </button>
        </div>
      </form>
    </div>
  );
}
