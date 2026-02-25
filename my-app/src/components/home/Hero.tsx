"use client"

import React, { useState } from "react"
import { motion } from "framer-motion"
import { Search, MapPin, Trophy, Navigation } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function Hero() {
    const [sport, setSport] = useState("All Sports")

    return (
        <div className="relative overflow-hidden pt-16 pb-24 md:pt-24 md:pb-32 lg:pt-32 lg:pb-40 rounded-b-[3rem] bg-zinc-950 dark:bg-black">
            {/* Decorative background elements */}
            <div className="absolute inset-0 z-0">
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:14px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
                <div className="absolute top-0 right-0 -mr-40 -mt-40 h-96 w-96 rounded-full bg-primary/20 blur-[100px]" />
                <div className="absolute bottom-0 left-0 -ml-40 -mb-40 h-96 w-96 rounded-full bg-secondary/20 blur-[100px]" />
            </div>

            <div className="container relative z-10 mx-auto px-4 max-w-5xl">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="text-center"
                >
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5 backdrop-blur-md mb-8">
                        <span className="flex h-2 w-2 rounded-full bg-primary animate-pulse" />
                        <span className="text-xs font-medium text-white/80 uppercase tracking-wider">Over 1,000 turfs live</span>
                    </div>

                    <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-white mb-6" style={{ fontFamily: 'var(--font-outfit)' }}>
                        Book Your Game.<br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
                            Find Your Squad.
                        </span>
                    </h1>

                    <p className="text-lg md:text-xl text-white/60 mb-10 max-w-2xl mx-auto">
                        Discover premium sports venues, connect with local players, and organize games effortlessly.
                    </p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        className="bg-white/10 backdrop-blur-xl border border-white/20 p-2 md:p-3 rounded-2xl md:rounded-full max-w-4xl mx-auto flex flex-col md:flex-row gap-2"
                    >
                        <div className="flex-1 flex items-center bg-white/5 rounded-xl md:rounded-full px-4 py-3 md:py-0 border border-transparent focus-within:border-primary/50 transition-colors gap-3">
                            <Trophy className="h-5 w-5 text-white/50" />
                            <select className="bg-transparent border-none outline-none w-full text-white appearance-none cursor-pointer">
                                <option value="All" className="text-black">Any Sport</option>
                                <option value="Football" className="text-black">Football (5v5 to 11v11)</option>
                                <option value="Cricket" className="text-black">Box Cricket</option>
                                <option value="Basketball" className="text-black">Basketball</option>
                                <option value="Tennis" className="text-black">Tennis / Padel</option>
                            </select>
                        </div>

                        <div className="hidden md:block w-px h-8 bg-white/20 self-center" />

                        <div className="flex-1 flex items-center bg-white/5 rounded-xl md:rounded-full px-4 py-3 md:py-0 border border-transparent focus-within:border-primary/50 transition-colors gap-3">
                            <MapPin className="h-5 w-5 text-white/50" />
                            <input
                                type="text"
                                placeholder="Where do you want to play?"
                                className="bg-transparent border-none outline-none w-full text-white placeholder:text-white/50"
                            />
                        </div>

                        <Button size="lg" className="rounded-xl md:rounded-full h-12 md:h-14 px-8 text-base font-semibold w-full md:w-auto mt-2 md:mt-0 shadow-[0_0_20px_rgba(16,185,129,0.3)] hover:shadow-[0_0_30px_rgba(16,185,129,0.5)] transition-shadow">
                            <Search className="h-5 w-5 mr-2" />
                            Search
                        </Button>
                    </motion.div>
                </motion.div>
            </div>
        </div>
    )
}
