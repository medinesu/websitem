import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Contact from './components/Contact';
import Footer from './components/Footer';
import StarryBackground from './components/StarryBackground';

export default function App() {
    return (
        <>
            <StarryBackground />
            <Navbar />
            <main>
                <Hero />
                <About />
                <Skills />
                <Contact />
            </main>
            <Footer />
        </>
    );
}
