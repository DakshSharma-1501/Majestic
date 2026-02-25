"use client"

import React, { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { MapPin, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { MOCK_CITIES } from "@/lib/mockData"
import { cn } from "@/lib/utils"

export default function CityModal() {
    const [isOpen, setIsOpen] = useState(false)
    const [selectedCity, setSelectedCity] = useState("Mumbai")

    useEffect(() => {
        const timer = setTimeout(() => setIsOpen(true), 1500)
        return () => clearTimeout(timer)
    }, [])

    const handleSelect = (city: string) => {
        setSelectedCity(city)
        setIsOpen(false)
        localStorage.setItem("majestic_turf_visited", "true")
    }

    return (
        <AnimatePresence>
            {isOpen && (
                <React.Fragment>
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm"
                    />
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 20 }}
                        className="fixed left-1/2 top-1/2 z-50 w-full max-w-lg -translate-x-1/2 -translate-y-1/2 px-4 shadow-2xl"
                    >
                        <div className="relative overflow-hidden rounded-3xl border border-border/50 bg-card p-6 md:p-8 flex flex-col gap-6">
                            <button
                                onClick={() => setIsOpen(false)}
                                className="absolute right-4 top-4 rounded-full p-2 hover:bg-muted"
                            >
                                <X className="h-5 w-5 text-muted-foreground" />
                            </button>

                            <div className="text-center space-y-2">
                                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 mb-4">
                                    <MapPin className="h-8 w-8 text-primary" />
                                </div>
                                <h2 className="text-2xl font-bold tracking-tight text-foreground" style={{ fontFamily: 'var(--font-outfit)' }}>
                                    Where are you playing?
                                </h2>
                                <p className="text-muted-foreground text-sm">
                                    Select your city to find the best turfs and games nearby.
                                </p>
                            </div>

                            <Button className="w-full relative group overflow-hidden rounded-2xl h-14" size="lg">
                                <span className="relative z-10 flex items-center gap-2">
                                    <MapPin className="h-5 w-5" />
                                    Detect My Location
                                </span>
                                <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
                            </Button>

                            <div className="relative">
                                <div className="absolute inset-0 flex items-center">
                                    <span className="w-full border-t border-border" />
                                </div>
                                <div className="relative flex justify-center text-xs uppercase">
                                    <span className="bg-card px-2 text-muted-foreground font-medium">
                                        Or select manually
                                    </span>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                                {MOCK_CITIES.map((city) => (
                                    <button
                                        key={city}
                                        onClick={() => handleSelect(city)}
                                        className={cn(
                                            "flex flex-col items-center justify-center rounded-xl border p-3 hover:border-primary/50 hover:bg-primary/5 transition-all text-sm font-medium",
                                            selectedCity === city ? "border-primary bg-primary/10 text-primary" : "border-border text-foreground"
                                        )}
                                    >
                                        {city}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                </React.Fragment>
            )}
        </AnimatePresence>
    )
}
