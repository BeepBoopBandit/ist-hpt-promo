import Link from "next/link";

export default function NavBar() {
  return (
    <nav className="sticky top-0 z-50 bg-[#990000] shadow-lg">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-center h-16">
          {/* Navigation Links */}
          <ul className="flex flex-wrap gap-4 sm:gap-6 md:gap-8 items-center text-sm sm:text-base font-medium">
            <li>
              <Link
                href="/"
                className="text-white hover:text-[#F8F5F0] transition-colors duration-200 px-2 py-1 rounded"
              >
                Home
              </Link>
            </li>
            <li>
              <Link
                href="/meaning"
                className="text-white hover:text-[#F8F5F0] transition-colors duration-200 px-2 py-1 rounded"
              >
                The importance of IST
              </Link>
            </li>
            <li>
              <Link
                href="/origins"
                className="text-white hover:text-[#F8F5F0] transition-colors duration-200 px-2 py-1 rounded"
              >
                Origins & Big Ideas
              </Link>
            </li>
            <li>
              <Link
                href="/people"
                className="text-white hover:text-[#F8F5F0] transition-colors duration-200 px-2 py-1 rounded"
              >
                Influential Thinkers
              </Link>
            </li>
            <li>
              <Link
                href="/implementation"
                className="text-white hover:text-[#F8F5F0] transition-colors duration-200 px-2 py-1 rounded"
              >
                Implementation
              </Link>
            </li>
            <li>
              <Link
                href="/writings"
                className="text-white hover:text-[#F8F5F0] transition-colors duration-200 px-2 py-1 rounded"
              >
                My Writings
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
