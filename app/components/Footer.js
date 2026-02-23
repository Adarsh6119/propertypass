import { Shield } from 'lucide-react'

export default function Footer() {
    return (
        <footer className="bg-gray-950 text-white py-12">
            <div className="container mx-auto px-4">
                <div className="grid md:grid-cols-4 gap-8 mb-8">
                    <div>
                        <div className="flex items-center gap-2 mb-4">
                            <div className="w-10 h-10 bg-green-500 rounded-xl flex items-center justify-center">
                                <Shield className="h-6 w-6 text-white" />
                            </div>
                            <span className="text-xl font-bold">PropertyPass</span>
                        </div>
                        <p className="text-gray-400 text-sm">
                            Varanasi's #1 property verification platform for trusted real estate transactions.
                        </p>
                    </div>
                    <div>
                        <h4 className="font-semibold mb-4">Product</h4>
                        <ul className="space-y-2 text-gray-400 text-sm">
                            <li><a href="/#features" className="hover:text-green-400">Features</a></li>
                            <li><a href="/#how-it-works" className="hover:text-green-400">How It Works</a></li>
                            <li><a href="/blog" className="hover:text-green-400">Blog</a></li>
                            <li><a href="/#pricing" className="hover:text-green-400">Pricing</a></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-semibold mb-4">Company</h4>
                        <ul className="space-y-2 text-gray-400 text-sm">
                            <li><a href="#" className="hover:text-green-400">About Us</a></li>
                            <li><a href="/#reviews" className="hover:text-green-400">Reviews</a></li>
                            <li><a href="#" className="hover:text-green-400">Contact</a></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-semibold mb-4">Contact</h4>
                        <ul className="space-y-2 text-gray-400 text-sm">
                            <li>support@propertypass.in</li>
                            <li>+91 84005 65666</li>
                            <li>Varanasi, UP, India</li>
                        </ul>
                    </div>
                </div>
                <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center">
                    <p className="text-gray-500 text-sm">© 2025 PropertyPass. All rights reserved.</p>
                    <p className="text-green-500 font-semibold">propertypass.in</p>
                </div>
            </div>
        </footer>
    )
}
