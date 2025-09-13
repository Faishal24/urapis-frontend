import { Github, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="w-full py-6 bg-neutral-900 text-neutral-200 flex flex-col items-center ">
      <div className="flex gap-4 mb-2">
        <a href="https://github.com/urapis" target="_blank" rel="noopener noreferrer" className="hover:text-white transition">
          <Github className="w-5 h-5" />
        </a>
        <a href="mailto:contact@urapis.com" className="hover:text-white transition">
          <Mail className="w-5 h-5" />
        </a>
      </div>
      <p className="text-xs">&copy; {new Date().getFullYear()} URAPIs. All rights reserved.</p>
    </footer>
  );
}
