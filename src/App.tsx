import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Home } from './pages/Home';
import { GiftSets } from './pages/GiftSets';
import { LeatherBags } from './pages/LeatherBags';
import { Notebooks } from './pages/Notebooks';
import { TechAccessories } from './pages/TechAccessories';
import { Brands } from './pages/Brands';
import { AboutContact } from './pages/AboutContact';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import ScrollToTop from './components/utils/ScrollToTop';

function App() {
    return (
        <Router>
            <ScrollToTop />
            <div className="flex flex-col min-h-screen">
                <Navbar />
                <main className="flex-grow">
                    <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/gift-sets" element={<GiftSets />} />
                        <Route path="/leather-bags" element={<LeatherBags />} />
                        <Route path="/notebooks" element={<Notebooks />} />
                        <Route path="/tech-accessories" element={<TechAccessories />} />
                        <Route path="/brands" element={<Brands />} />
                        <Route path="/about" element={<AboutContact />} />
                    </Routes>
                </main>
                <Footer />
            </div>
        </Router>
    );
}

export default App;
