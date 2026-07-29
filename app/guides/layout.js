import Header from '@/app/components/Header';
import Footer from '@/app/components/Footer';

export default function GuidesLayout({ children }) {
    return (
        <div className="bg-white min-h-screen font-sans">
            <Header />
            <div className="pt-20">
                {children}
            </div>
            <Footer />
        </div>
    );
}
