import { CircleQuestionMark } from "lucide-react";
import Image from "next/image";
import { Button } from "../ui/button";

export default function Navbar() {
  return (
    <header className="group h-13 border-b flex w-full items-center justify-between px-6 py-2.5">
      <div className="flex gap-1 items-center">
        <Image
          src="https://placehold.co/110x42"
          alt="Logo"
          width={110}
          height={30}
          className="h-10.5 w-27.5 rounded pr-3.5"
          priority
          unoptimized
        />
        <Button variant="ghost" className="px-2 text-xs block">
          <a href="#">Docs</a>
        </Button>
        <Button variant="ghost" className="px-2 text-xs block">
          <a href="#">About us</a>
        </Button>
      </div>

      <div className="flex gap-1 items-center">
        <Button variant="ghost">
          <CircleQuestionMark />
        </Button>
        <Button className="text-xs block">
          <a href="#">Sign In</a>
        </Button>
        <Button variant="ghost" className="text-xs block">
          <a href="#">Sign Up</a>
        </Button>
      </div>
    </header>
  );
}
