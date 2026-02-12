import Link from 'next/link'
import { Heart } from 'lucide-react'

export default function Navbar() {
    return (
        <nav className="bg-white shadow-sm border-b sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16">
                    <div className="flex">
                        <Link href="/" className="flex-shrink-0 flex items-center gap-2">
                            <Heart className="h-8 w-8 text-brand-red fill-current" />
                            <span className="font-bold text-xl tracking-tight text-gray-900">
                                Blood<span className="text-brand-red">Link</span>
                            </span>
                        </Link>
                    </div>
                    <div className="flex items-center gap-4">
                        <Link
                            href="/register"
                            className="text-gray-600 hover:text-brand-red font-medium transition-colors"
                        >
                            Register Donor
                        </Link>
                        <Link
                            href="/request"
                            className="bg-brand-red text-white px-4 py-2 rounded-full font-medium hover:bg-brand-dark transition-colors shadow-sm"
                        >
                            Request Blood
                        </Link>
                    </div>
                </div>
            </div>
        </nav>
    )
}
