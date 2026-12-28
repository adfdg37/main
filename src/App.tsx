import Hero from '@/sections/Hero';
import Modes from '@/sections/Modes';
import Maps from '@/sections/Maps';
import Weapons from '@/sections/Weapons';
import WhyCs2 from '@/sections/WhyCs2';
import Footer from '@/sections/Footer';

function App() {
  return (
    <div className="min-h-screen">
      <Hero />
      <Modes />
      <Maps />
      <Weapons />
      <WhyCs2 />
      <Footer />
    </div>
  );
}

export default App;
