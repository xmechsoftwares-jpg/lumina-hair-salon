/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { BookingForm } from './components/BookingForm';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <main className="min-h-screen">
      <Hero />
      <Services />
      <BookingForm />
      <Footer />
    </main>
  );
}
