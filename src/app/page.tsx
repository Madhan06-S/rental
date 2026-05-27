"use client";
import Image from "next/image";
import { useState } from "react";
import { ArrowRight, Star, ShieldCheck, MapPin, Clock } from "lucide-react";

import FinalBossLoader from "@/components/FinalBossLoader";

import Link from "next/link";

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);

  const fleet = [
    {
      name: "Maruti Swift",
      category: "hatchback",
      price: 799,
      image: "https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?w=800",
      features: ["Fuel Efficient", "Compact", "USB Charger", "AC"],
      rating: 4.6,
    },
    {
      name: "Hyundai i20",
      category: "hatchback",
      price: 999,
      image: "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fd?w=800",
      features: ["Premium Audio", "Reverse Camera", "Spacious", "Bluetooth"],
      rating: 4.7,
    },
    {
      name: "Honda City",
      category: "sedan",
      price: 1299,
      image: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800",
      features: ["Sunroof", "Alloy Wheels", "Smooth Drive", "Bluetooth"],
      rating: 4.7,
    },
    {
      name: "Hyundai Creta",
      category: "suv",
      price: 1599,
      image: "https://images.unsplash.com/photo-1629896942959-1e3df6a16147?w=800",
      features: ["Panoramic Sunroof", "Ventilated Seats", "Cruise Control", "LED DRLs"],
      rating: 4.8,
    },
    {
      name: "Toyota Innova Crysta",
      category: "muv",
      price: 1899,
      image: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=800",
      features: ["7 Seats", "Ultimate Comfort", "Rear AC", "Spacious"],
      rating: 4.8,
    },
    {
      name: "Mahindra XUV700",
      category: "suv",
      price: 2499,
      image: "https://images.unsplash.com/photo-1605893477799-b99e3b8b9347?w=800",
      features: ["ADAS Level 2", "Sony Audio", "Smart Door Handles", "7 Seats"],
      rating: 4.9,
    },
    {
      name: "Toyota Fortuner",
      category: "suv",
      price: 3499,
      image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=800",
      features: ["4x4 Drive", "Rugged", "Premium Leather", "High Ground Clearance"],
      rating: 4.9,
    },
    {
      name: "BMW 5 Series",
      category: "luxury",
      price: 4999,
      image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800",
      features: ["Leather Seats", "Sunroof", "ADAS", "Premium Audio"],
      rating: 4.9,
    }
  ];

  return (
    <>
      <FinalBossLoader onComplete={() => setIsLoading(false)} />

      <div className={`flex flex-col w-full transition-opacity duration-1000 ${isLoading ? "opacity-0" : "opacity-100"}`}>
        {/* Hero Section */}
        <section className="relative h-[85vh] w-full flex items-center justify-center overflow-hidden bg-[#050505] px-4">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?q=80&w=2000"
            alt="Hero Background"
            fill
            className="object-cover opacity-20 mix-blend-overlay"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/60 to-transparent" />
        </div>

        <div className="relative z-10 w-full max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="flex-1 space-y-6 animate-fade-in-up">
            
            {/* AUDI A4 MATRIX LED ANIMATION */}
            <div className="flex items-center gap-1 mb-6 opacity-80">
               {/* Left Headlight (Sweeps Right to Left: meaning the inner ones light up first, moving outward. Let's make index 0 the innermost) */}
               <div className="flex gap-1 flex-row-reverse">
                 {[...Array(6)].map((_, i) => (
                    <div 
                      key={`left-${i}`} 
                      className="w-4 h-1.5 md:w-6 md:h-2 bg-white/10 rounded-sm animate-matrix" 
                      style={{ animationDelay: `${i * 0.15}s` }}
                    />
                 ))}
               </div>
               
               {/* Center Grille Spacer */}
               <div className="w-12 md:w-24"></div>

               {/* Right Headlight (Sweeps Left to Right) */}
               <div className="flex gap-1">
                 {[...Array(6)].map((_, i) => (
                    <div 
                      key={`right-${i}`} 
                      className="w-4 h-1.5 md:w-6 md:h-2 bg-white/10 rounded-sm animate-matrix" 
                      style={{ animationDelay: `${i * 0.15}s` }}
                    />
                 ))}
               </div>
            </div>

            <h1 className="text-5xl md:text-7xl font-bold font-heading tracking-tight text-white leading-tight">
              Drive the <span className="bg-clip-text text-transparent bg-gradient-to-r from-gray-200 to-gray-500">Extraordinary</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 max-w-2xl font-light">
              Premium car rental in Coimbatore. Choose self-drive or relax with our professional chauffeurs.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-4">
              <Link href="#fleet-section" className="h-12 px-8 rounded-full bg-white text-black font-semibold tracking-wide hover:bg-gray-200 transition-all flex items-center gap-2 group">
                Browse Fleet
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link href="/signup" className="h-12 flex items-center justify-center px-8 rounded-full bg-white/10 text-white backdrop-blur-md border border-white/20 font-medium hover:bg-white/20 transition-all">
                Download App
              </Link>
            </div>
          </div>
          
          <div className="flex-1 hidden md:block" id="corporate">
            {/* Minimalist Booking Card inside Hero */}
            <div className="bg-background/80 backdrop-blur-xl border border-white/10 shadow-2xl rounded-2xl p-6 md:p-8 w-full max-w-md ml-auto translate-y-8 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
              <h3 className="text-xl font-semibold mb-6">Quick Reservation</h3>
              <form className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm text-gray-400 font-medium">Pickup Location</label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                    <input type="text" placeholder="Enter landmark or area" className="w-full h-12 bg-white/5 border border-white/10 rounded-lg pl-10 pr-4 text-white placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-white transition-shadow" defaultValue="Coimbatore Airport" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm text-gray-400 font-medium">Date</label>
                    <input type="date" className="w-full h-12 bg-white/5 border border-white/10 rounded-lg px-4 text-white focus:outline-none focus:ring-1 focus:ring-white transition-shadow" />
                  </div>
                   <div className="space-y-2">
                    <label className="text-sm text-gray-400 font-medium">Mode</label>
                    <select className="w-full h-12 bg-[#1c1c1e] text-white border border-white/10 rounded-lg px-4 focus:outline-none focus:ring-1 focus:ring-white transition-shadow">
                      <option value="self_drive">Self Drive</option>
                      <option value="driver">With Driver</option>
                    </select>
                  </div>
                </div>
                <Link href="/#fleet-section" className="w-full h-12 mt-4 flex items-center justify-center rounded-lg bg-white text-black font-semibold hover:bg-gray-200 transition-colors">
                  Check Availability
                </Link>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Stats / Features */}
      <section id="about" className="py-16 md:py-24 px-4 bg-background">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          <div className="flex items-start gap-4 p-6 rounded-2xl bg-[#111] border border-white/5 hover:border-white/10 transition-colors group">
            <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
              <ShieldCheck className="w-6 h-6 text-white" />
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-2 text-white">Fully comprehensively Insured</h4>
              <p className="text-gray-400 leading-relaxed text-sm">Every vehicle in our fleet is fully insured, providing you with complete peace of mind during your journey.</p>
            </div>
          </div>
          <div className="flex items-start gap-4 p-6 rounded-2xl bg-[#111] border border-white/5 hover:border-white/10 transition-colors group">
            <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
              <Star className="w-6 h-6 text-white" />
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-2 text-white">Premium Spotless Fleet</h4>
              <p className="text-gray-400 leading-relaxed text-sm">Our vehicles are carefully maintained to showroom standards and deep-cleaned before every dispatch.</p>
            </div>
          </div>
          <div className="flex items-start gap-4 p-6 rounded-2xl bg-[#111] border border-white/5 hover:border-white/10 transition-colors group">
            <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
              <Clock className="w-6 h-6 text-white" />
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-2 text-white">24/7 Roadside Assistance</h4>
              <p className="text-gray-400 leading-relaxed text-sm">We provide round-the-clock support. Our team is always ready to assist you wherever you are.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Fleet Section */}
      <section id="fleet-section" className="py-16 md:py-32 px-4 bg-[#0a0a0a]">
        <div className="max-w-6xl mx-auto flex flex-col items-center">
          <div className="text-center mb-16">
            <h2 className="text-sm font-bold tracking-widest text-gray-500 uppercase mb-4">Our Garage</h2>
            <h3 className="text-4xl md:text-5xl font-heading font-bold text-white mb-6">Unrivaled Collection</h3>
            <p className="text-lg text-gray-400 max-w-2xl mx-auto">From practical hatchbacks for city errands to absolute luxury for special occasions. Find the uncompromising match for your journey.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 w-full">
            {fleet.map((car, idx) => (
              <div key={idx} className="group relative flex flex-col rounded-2xl bg-[#111] border border-white/5 overflow-hidden hover:-translate-y-2 hover:shadow-2xl hover:shadow-white/5 transition-all duration-300">
                <div className="relative h-48 w-full overflow-hidden">
                  <Image
                    src={car.image}
                    alt={car.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/10 text-xs font-semibold text-white uppercase tracking-wider">
                      {car.category}
                    </span>
                  </div>
                </div>
                
                <div className="p-6 flex flex-col flex-1">
                  <div className="flex justify-between items-start mb-4">
                    <h4 className="text-xl font-bold font-heading text-white">{car.name}</h4>
                    <div className="flex items-center gap-1 bg-[#1a1a1a] px-2 py-1 rounded-lg">
                      <Star className="w-3.5 h-3.5 text-yellow-500 fill-yellow-500" />
                      <span className="text-sm font-medium text-white">{car.rating}</span>
                    </div>
                  </div>
                  
                  <div className="flex flex-wrap gap-2 mb-6">
                    {car.features.map((feature, fidx) => (
                      <span key={fidx} className="text-xs px-2 py-1 rounded-md bg-[#1a1a1a] text-gray-400 border border-white/5">
                        {feature}
                      </span>
                    ))}
                  </div>
                  
                  <div className="mt-auto flex items-center justify-between pt-4 border-t border-white/5">
                    <div>
                      <p className="text-xs text-gray-500 uppercase font-semibold">From</p>
                      <p className="text-xl font-bold text-white">₹{car.price}<span className="text-sm font-normal text-gray-500">/day</span></p>
                    </div>
                    <Link href={`/book/${encodeURIComponent(car.name)}`} className="w-10 h-10 rounded-full bg-white text-black flex items-center justify-center group-hover:bg-gray-200 transition-colors">
                      <ArrowRight className="w-5 h-5 -rotate-45 group-hover:rotate-0 transition-transform" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-16 flex justify-center">
             <Link href="/#fleet-section" className="h-12 flex items-center justify-center px-8 rounded-full bg-transparent text-white border border-white/20 font-medium hover:bg-white/10 transition-all">
                View All Vehicles
             </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="contact" className="py-24 px-4 bg-primary relative overflow-hidden">
         <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:14px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"></div>
         <div className="max-w-4xl mx-auto text-center relative z-10">
            <h2 className="text-4xl md:text-6xl font-heading font-bold text-white mb-6">Ready to hit the road?</h2>
            <p className="text-xl text-gray-400 mb-10 max-w-2xl mx-auto">
               Join thousands of satisfied customers and experience the best car rental service in Coimbatore. Your perfect ride awaits.
            </p>
            <div className="flex items-center justify-center gap-4">
              <Link href="/#fleet-section" className="h-14 flex items-center justify-center px-10 rounded-full bg-white text-black text-lg font-semibold tracking-wide hover:scale-105 active:scale-95 transition-all">
                Book Now
              </Link>
            </div>
         </div>
      </section>
      </div>
    </>
  );
}
