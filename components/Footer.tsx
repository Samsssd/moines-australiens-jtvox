import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-gray-800 text-white py-6 mt-12">
      <div className="container mx-auto px-4 text-center">
        <p className="mb-2">&copy; 2023 Moines Australiens. Tous droits réservés.</p>
        <Link href="/victor-wembanyama" className="text-blue-300 hover:text-blue-100 underline">
          Victor Wembanyama
        </Link>
      </div>
    </footer>
  );
}