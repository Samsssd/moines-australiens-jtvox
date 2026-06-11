import Link from "next/link";

export default function Header() {
  return (
    <header className="bg-white shadow-sm">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center h-16">
        <div className="flex-shrink-0">
          <Link href="/" className="text-xl font-bold text-gray-900">
            Victor Wembanyama
          </Link>
        </div>
        <div className="flex space-x-8">
          <Link href="/vie-quotidienne" className="text-gray-700 hover:text-gray-900 px-3 py-2 text-sm font-medium">
            Vie Quotidienne
          </Link>
          <Link href="/histoire" className="text-gray-700 hover:text-gray-900 px-3 py-2 text-sm font-medium">
            Histoire
          </Link>
          <Link href="/victor-wembanyama" className="text-gray-700 hover:text-gray-900 px-3 py-2 text-sm font-medium">
            Victor Wembanyama
          </Link>
        </div>
      </nav>
    </header>
  );
}