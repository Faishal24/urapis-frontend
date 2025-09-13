import { CheckCircle } from "lucide-react";

const features = [
  "RESTful API - Clean HTTP API with structured JSON responses",
  "JWT Authentication - Secure token-based authentication with refresh tokens",
  "Email Verification - Automated email verification system with SMTP integration",
  "Password Management - Secure password reset and forgot password functionality",
  "Rate Limiting - Built-in rate limiting to prevent abuse and brute force attacks",
  "Request Logging - Comprehensive request logging with correlation IDs",
  "Database Integration - PostgreSQL database with migration support",
  "Config Management - Environment-based configuration",
  "Custom Router - Lightweight, high-performance HTTP router built on net/http",
  "Middleware Support - Extensible middleware system for cross-cutting concerns",
];

export function FeatureSection() {
  return (
    <section className="mx-auto max-w-5xl px-6  flex flex-col items-center justify-center">
      <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 w-full max-w-2xl text-left mb-8">
        {features.map((feature, idx) => (
          <li
            key={idx}
            className="flex items-start gap-2 text-sm md:text-base text-neutral-800"
          >
            <CheckCircle className="w-5 h-5 text-green-500 mt-1 shrink-0" />
            <span>{feature}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
