import Link from "next/link";
import Button from "@/components/ui/Button";
export default function Header() {
  return (
    <header className="flex px-20 py-10 justify-between items-center text-mist-300">
      <h1 className="text-[28px] font-bold">JekMNL</h1>
      <nav className="flex gap-12 font-mono text-[14px]">
        <Link href="/about">About</Link>
        <Link href="/gallery">Gallery</Link>
        <Link href="/services">Services</Link>
        <Link href="/aftercare">Aftercare</Link>
        <Link href="/contact">Contact</Link>
      </nav>
      <Button text="Some Button" />
    </header>
  );
}
