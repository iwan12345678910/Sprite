/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Culture from './components/Culture';
import Products from './components/Products';
import Interactive from './components/Interactive';
import Campaign from './components/Campaign';
import Newsletter from './components/Newsletter';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-sprite-dark text-white font-sans selection:bg-sprite-green selection:text-black">
      <Navbar />
      <main>
        <Hero />
        <Culture />
        <Products />
        <Interactive />
        <Campaign />
        <Newsletter />
      </main>
      <Footer />
    </div>
  );
}
