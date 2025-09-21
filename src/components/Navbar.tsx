import Link from "next/link";

export default function Navbar() {
  const navLink = [
    {
      path: "/",
      name: "Home",
    },
    {
      path: "/gallery",
      name: "Gallery",
    },
    {
      path: "/blog",
      name: "Blog",
    },
    {
      path: "/contact",
      name: "Contact",
    },
    {
      path: "/about",
      name: "About",
    },
    {
      path: "/login",
      name: "Login",
    },
  ];
  return (
    <div className="border-b border-gray-400">
      <div className="max-w-[1400px] mx-auto flex items-center justify-between py-4 ">
        <h1 className="text-4xl font-medium">Nextjs App</h1>
        <ul className=" flex items-center gap-5">
          {navLink.map((link, index) => (
            <Link key={index} href={link.path}>
              {link.name}
            </Link>
          ))}
        </ul>
      </div>
    </div>
  );
}
