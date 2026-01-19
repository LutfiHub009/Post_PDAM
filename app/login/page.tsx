import Link from "next/link";

export default function LoginPage() {
  return (
    <div className="w-full h-dvh flex items-center justify-center">
      <div className="bg-slate-100 w-full md:w-1/2 lg:w-1/3 p-5">
        <h1 className="font-bold text-2xl text-center  mb-5">Login</h1>
        <input
          type="text"
          placeholder="masukan username"
          className="w-full p-2 border rounded-sm mb-3"
        />
        <input
          type="password"
          placeholder="masukan password"
          className="w-full p-2 border rounded-sm mt-3"
        />

        <button className="w-full bg-blue-500 text-white p-2 rounded-sm mt-5">
          Login
        </button>
        <Link href="/register">
          <button className="w-full bg-green-500 border-gray-700 text-white p-2 rounded-sm mt-3 cursor-pointer">
            Register
          </button>
        </Link>
      </div>
    </div>
  );
}
