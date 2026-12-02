"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const LINKS = [
  { href: "/", label: "Chiếu Toàn Ảnh" },
  { href: "/kinh-dich", label: "64 Quẻ" },
  { href: "/bat-quai", label: "Bát Quái" },
  { href: "/ngu-hanh", label: "Ngũ Hành" },
  { href: "/ha-do-lac-thu", label: "Hà Đồ · Lạc Thư" },
  { href: "/tiet-khi", label: "24 Tiết Khí" },
  { href: "/tu-tuong", label: "Tứ Tượng" },
  { href: "/gieo-que", label: "Gieo Quẻ" },
];

const Nav = () => {
  const pathname = usePathname();
  return (
    <header className="nav">
      <Link href="/" className="brand">
        <span className="brand-mark">☯</span> I Ching Cosmos
      </Link>
      <nav>
        {LINKS.map((l) => {
          const active = l.href === "/" ? pathname === "/" : pathname.startsWith(l.href);
          return (
            <Link key={l.href} href={l.href} className={active ? "active" : undefined}>
              {l.label}
            </Link>
          );
        })}
      </nav>
    </header>
  );
};

export default Nav;
