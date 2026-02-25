"use client"

import React, { useState } from "react"
import { Calendar, Clock, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function BookingWidget() {
    const [selectedDate, setSelectedDate] = useState<number>(0)

    const dates = [
        { day: "Mon", date: "28" },
        { day: "Tue", date: "29" },
        { day: "Wed", date: "30" },
        { day: "Thu", date: "31" },
        { day: "Fri", date: "01" },
        { day: "Sat", date: "02" },
        { day: "Sun", date: "03" },
    ]

    return (
        <div className="w-full">
            {/* Desktop Widget */}
            <div className="hidden lg:block bg-card border border-border/50 rounded-3xl p-6 shadow-xl sticky top-24 backdrop-blur-xl">
                <div className="text-2xl font-bold mb-6">₹1,500 <span className="text-sm font-normal text-muted-foreground">/ hour</span></div>

                <div className="space-y-6">
                    <div>
                        <div className="flex items-center justify-between mb-3">
                            <h4 className="font-semibold text-sm">Select Date</h4>
                            <button className="text-xs text-primary font-medium flex items-center">
                                October <ChevronRight className="h-3 w-3 ml-0.5" />
                            </button>
                        </div>
                        <div className="flex gap-2 overflow-x-auto pb-2 hide-scrollbar">
                            {dates.map((d, i) => (
                                <button
                                    key={i}
                                    onClick={() => setSelectedDate(i)}
                                    className={`flex-shrink-0 w-12 h-16 flex flex-col items-center justify-center rounded-2xl border transition-colors ${selectedDate === i
                                            ? "border-primary bg-primary text-primary-foreground shadow-md shadow-primary/20"
                                            : "border-border hover:border-primary/50 text-foreground"
                                        }`}
                                >
                                    <span className="text-xs opacity-80 mb-1">{d.day}</span>
                                    <span className="font-bold text-lg">{d.date}</span>
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="bg-muted rounded-2xl p-4 flex items-center justify-center border border-border border-dashed h-24 text-muted-foreground text-sm">
                        Select slots in checkout
                    </div>

                    <Button className="w-full h-14 text-base rounded-2xl shadow-[0_0_20px_rgba(16,185,129,0.2)]">
                        Book Now
                    </Button>

                    <p className="text-center text-xs text-muted-foreground mt-4">
                        You wont be charged yet
                    </p>
                </div>
            </div>

            {/* Mobile Sticky Bar */}
            <div className="lg:hidden fixed bottom-16 left-0 right-0 z-40 bg-background/90 backdrop-blur-xl border-t border-border/50 p-4 pb-safe flex items-center justify-between shadow-[0_-10px_40px_rgba(0,0,0,0.1)]">
                <div>
                    <div className="text-xs text-muted-foreground font-medium mb-0.5">Starting from</div>
                    <div className="text-xl font-bold">₹1,500 <span className="text-xs font-normal text-muted-foreground">/ hr</span></div>
                </div>
                <Button size="lg" className="rounded-2xl px-8 shadow-sm">
                    Book Now
                </Button>
            </div>
        </div>
    )
}
