export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-purple-900 via-black to-blue-900 text-center">
      {/* Glowing Name */}
      <h1 className="text-6xl md:text-8xl font-extrabold text-white animate-glow">
        Ali Ahmad
      </h1>

      {/* Tagline */}
      <p className="mt-6 text-xl md:text-2xl text-gray-300 max-w-2xl animate-fade">
        Artificial Intelligence Student • Dreaming Big • Building the Future 🚀
      </p>
    </main>
  );
}
