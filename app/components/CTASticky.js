export default function CTASticky({ locality }) {
    return (
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4 shadow-lg md:hidden">
            <button className="w-full bg-blue-600 text-white font-bold py-3 rounded-lg uppercase tracking-wider">
                Verify Plot in {locality}
            </button>
        </div>
    )
}
