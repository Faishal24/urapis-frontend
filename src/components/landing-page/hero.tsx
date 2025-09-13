export default function HeroSection() {
  return (
    <section className="mx-auto max-w-5xl px-6 pt-16 flex flex-col items-center justify-center text-center">
      <div className="mb-8">
        <h1 className="text-4xl md:text-5xl font-extrabold text-neutral-900 mb-2">
          URAPIs
        </h1>
        <h2 className="text-lg md:text-xl font-semibold text-neutral-700 mb-4">
          User Registration & Authentication APIs
        </h2>
        <p className="text-base md:text-lg text-neutral-600 mb-6">
          A scalable, microservice-ready authentication and user management
          service built with Go. Secure user registration, email verification,
          authentication, and password management with modular architecture for
          easy scaling.
        </p>
        <div className="flex gap-4 justify-center mb-8">
          <a
            href="#get-started"
            className="bg-neutral-900 text-white px-6 py-2 rounded-lg font-semibold hover:bg-neutral-800 transition"
          >
            Get Started
          </a>
          <a
            href="#docs"
            className="bg-white border border-neutral-300 text-neutral-900 px-6 py-2 rounded-lg font-semibold hover:bg-neutral-100 transition"
          >
            View Docs
          </a>
        </div>
      </div>
    </section>
  );
}
