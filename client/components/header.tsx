import Navbar from "./navbar";
import MobileNavbar from "./mobile-navbar";

export default function Header() {
    return (
        <>
            <div className="hidden md:block">
                <Navbar />
            </div>
            <div className="block md:hidden">
                <MobileNavbar />
            </div>
        </>
    );
}
