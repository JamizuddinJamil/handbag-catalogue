"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function InquiryDrawer({ productName }: { productName: string }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* 1. The Trigger Button (This replaces the static button on your product page) */}
      <button 
        onClick={() => setIsOpen(true)}
        className="w-full bg-black text-white py-5 rounded-none font-bold hover:bg-zinc-800 transition-all uppercase tracking-[0.2em] text-xs"
      >
        Request Product Details
      </button>

      {/* 2. The Drawer Overlay */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Dark Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[60]"
            />

            {/* Sliding Panel */}
            <motion.div 
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed right-0 top-0 h-full w-full max-w-md bg-white z-[70] shadow-2xl p-10 flex flex-col"
            >
              <button 
                onClick={() => setIsOpen(false)}
                className="absolute top-6 right-6 text-zinc-400 hover:text-black uppercase text-[10px] tracking-widest"
              >
                Close ✕
              </button>

              <div className="mt-12">
                <p className="text-[10px] uppercase tracking-[0.3em] text-zinc-400 mb-2">Inquiry for</p>
                <h2 className="text-2xl font-bold tracking-tighter uppercase mb-10 border-b pb-4">{productName}</h2>

                <form className="space-y-6">
                  <div>
                    <label className="block text-[10px] uppercase tracking-widest mb-2 font-bold">Full Name</label>
                    <input type="text" className="w-full border-b border-zinc-200 py-2 outline-none focus:border-black transition-colors" placeholder="Jane Doe" />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase tracking-widest mb-2 font-bold">Email Address</label>
                    <input type="email" className="w-full border-b border-zinc-200 py-2 outline-none focus:border-black transition-colors" placeholder="jane@example.com" />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase tracking-widest mb-2 font-bold">Message</label>
                    <textarea rows={4} className="w-full border border-zinc-100 p-3 text-sm outline-none focus:border-black transition-colors" placeholder="I would like to know more about the availability of this piece..." />
                  </div>
                  
                  <button type="submit" className="w-full bg-black text-white py-4 text-xs uppercase tracking-widest font-bold hover:bg-zinc-800 transition-colors">
                    Send Inquiry
                  </button>
                </form>

                <p className="mt-8 text-[9px] text-zinc-400 leading-relaxed uppercase tracking-tighter">
                  By clicking send, you agree to our terms of service. A concierge member will contact you shortly.
                </p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}