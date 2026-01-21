import Navbar from './Navbar';

const Layout = ({ children }) => {
    return (
        <div className="min-h-screen flex flex-col bg-white">
            <Navbar />
            <main className="flex-grow pt-20">
                {children}
            </main>
            <footer className="bg-white py-12 text-center text-slate-300 text-xs font-bold uppercase tracking-widest border-t border-gray-50">
                &copy; {new Date().getFullYear()} JAA PIZZERIA. Crafted with Passion.
            </footer>
        </div>
    );
};

export default Layout;
