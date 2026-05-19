import { useState, FormEvent } from 'react';
import { motion } from 'motion/react';

export function BookingForm() {
  const [status, setStatus] = useState<'idle' | 'submitted'>('idle');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setStatus('submitted');
  };

  return (
    <section id="book" className="py-24 sm:py-32 px-6 bg-stone-900 text-stone-100 flex justify-center border-t border-stone-800">
      <div className="max-w-4xl w-full grid grid-cols-1 lg:grid-cols-2 gap-16">
        <div>
          <h2 className="text-4xl md:text-5xl font-serif mb-6">Reserve a Chair</h2>
          <p className="text-stone-400 font-light leading-relaxed mb-10">
            Due to high demand, we recommend booking your appointment at least a week in advance. Our salon coordinator will contact you shortly to confirm your selected time string.
          </p>
          
          <div className="space-y-6">
            <div>
              <h4 className="text-xs uppercase tracking-[0.2em] text-stone-500 mb-2">Location</h4>
              <p className="text-stone-300 font-light">125 Fashion Ave, Suite 3<br/>New York, NY 10018</p>
            </div>
            <div>
              <h4 className="text-xs uppercase tracking-[0.2em] text-stone-500 mb-2">Hours</h4>
              <p className="text-stone-300 font-light">Tue - Sat: 10AM — 7PM<br/>Sun - Mon: Closed</p>
            </div>
          </div>
        </div>

        <div className="bg-stone-800 p-8 sm:p-10 border border-stone-700">
          {status === 'submitted' ? (
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }}
              className="h-full flex flex-col items-center justify-center text-center space-y-4"
            >
              <div className="w-16 h-16 rounded-full border border-green-500/30 flex items-center justify-center mb-2">
                <div className="w-2 h-2 rounded-full bg-green-500"></div>
              </div>
              <h3 className="text-2xl font-serif text-white">Request Received</h3>
              <p className="text-stone-400 font-light">
                We're reviewing our schedule and will reach out to confirm your booking shortly.
              </p>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-xs uppercase tracking-[0.1em] text-stone-400 mb-2">Full Name</label>
                <input 
                  id="name"
                  type="text" 
                  required
                  className="w-full bg-stone-900 border border-stone-700 px-4 py-3 text-stone-100 placeholder:text-stone-600 focus:outline-none focus:border-stone-500 transition-colors"
                  placeholder="Jane Doe"
                />
              </div>
              
              <div>
                <label htmlFor="email" className="block text-xs uppercase tracking-[0.1em] text-stone-400 mb-2">Email Address</label>
                <input 
                  id="email"
                  type="email" 
                  required
                  className="w-full bg-stone-900 border border-stone-700 px-4 py-3 text-stone-100 placeholder:text-stone-600 focus:outline-none focus:border-stone-500 transition-colors"
                  placeholder="jane@example.com"
                />
              </div>

              <div>
                <label htmlFor="service" className="block text-xs uppercase tracking-[0.1em] text-stone-400 mb-2">Preferred Service</label>
                <select 
                  id="service"
                  required
                  className="w-full bg-stone-900 border border-stone-700 px-4 py-3 text-stone-100 placeholder:text-stone-600 focus:outline-none focus:border-stone-500 transition-colors appearance-none"
                >
                  <option value="">Select a service</option>
                  <option value="haircut">Signature Haircut</option>
                  <option value="color">Balayage & Color</option>
                  <option value="event">Event Styling</option>
                  <option value="spa">Scalp Spa</option>
                </select>
              </div>

              <button 
                type="submit"
                className="w-full bg-stone-100 text-stone-900 py-4 text-sm font-medium tracking-[0.2em] uppercase hover:bg-white transition-colors mt-4"
              >
                Request Booking
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
