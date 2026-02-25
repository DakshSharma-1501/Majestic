"use client"

import React, { useState, useEffect } from "react"
import { Check, Clock, AlertCircle } from "lucide-react"
import { cn } from "@/lib/utils"

type SlotState = "available" | "booked" | "locked" | "peak"
type Slot = { id: string, time: string, state: SlotState, price: number }

const MOCK_SLOTS: Slot[] = [
    { id: "s1", time: "06:00 AM", state: "available", price: 1000 },
    { id: "s2", time: "07:00 AM", state: "peak", price: 1500 },
    { id: "s3", time: "08:00 AM", state: "peak", price: 1500 },
    { id: "s4", time: "09:00 AM", state: "booked", price: 1200 },
    { id: "s5", time: "10:00 AM", state: "available", price: 1200 },
    { id: "s6", time: "11:00 AM", state: "locked", price: 1200 },
    { id: "s7", time: "04:00 PM", state: "available", price: 1500 },
    { id: "s8", time: "05:00 PM", state: "peak", price: 1800 },
    { id: "s9", time: "06:00 PM", state: "peak", price: 1800 },
    { id: "s10", time: "07:00 PM", state: "booked", price: 2000 },
    { id: "s11", time: "08:00 PM", state: "available", price: 2000 },
    { id: "s12", time: "09:00 PM", state: "available", price: 2000 },
]

export default function TimeSlotGrid({ onSelectAmount }: { onSelectAmount: (amount: number) => void }) {
    const [selectedSlot, setSelectedSlot] = useState<string | null>(null)
    const [timeLeft, setTimeLeft] = useState<number>(300) // 5 minutes

    useEffect(() => {
        let timer: NodeJS.Timeout
        if (selectedSlot && timeLeft > 0) {
            timer = setInterval(() => {
                setTimeLeft(prev => prev - 1)
            }, 1000)
        } else if (timeLeft === 0) {
            setSelectedSlot(null) // Reset on timeout
        }
        return () => clearInterval(timer)
    }, [selectedSlot, timeLeft])

    const handleSelect = (slot: Slot) => {
        if (slot.state === "booked" || slot.state === "locked") return

        if (selectedSlot === slot.id) {
            setSelectedSlot(null)
            onSelectAmount(0)
        } else {
            setSelectedSlot(slot.id)
            setTimeLeft(300) // Reset timer to 5 mins
            onSelectAmount(slot.price)
        }
    }

    const formatTime = (seconds: number) => {
        const m = Math.floor(seconds / 60).toString().padStart(2, '0')
        const s = (seconds % 60).toString().padStart(2, '0')
        return `${m}:${s}`
    }

    const getSlotStyles = (state: SlotState, isSelected: boolean) => {
        if (isSelected) return "border-secondary bg-secondary/10 text-secondary shadow-[0_0_0_1px_rgba(59,130,246,1)]"

        switch (state) {
            case "available": return "border-primary/50 text-foreground hover:border-primary hover:bg-primary/5 cursor-pointer"
            case "peak": return "border-slot-peak/50 text-foreground hover:border-slot-peak hover:bg-slot-peak/5 cursor-pointer"
            case "booked": return "border-destructive/30 bg-destructive/5 text-destructive/60 cursor-not-allowed opacity-60"
            case "locked": return "border-slot-locked/30 bg-slot-locked/5 text-slot-locked/60 cursor-not-allowed opacity-60 flex-col gap-0.5"
        }
    }

    return (
        <div className="space-y-6">
            <div className="flex flex-wrap items-center gap-4 text-sm bg-card p-4 rounded-2xl border border-border/50">
                <div className="flex items-center gap-2"><div className="w-4 h-4 rounded bg-primary/20 border border-primary/50" /> Available</div>
                <div className="flex items-center gap-2"><div className="w-4 h-4 rounded bg-slot-peak/20 border border-slot-peak/50" /> Peak Hour</div>
                <div className="flex items-center gap-2"><div className="w-4 h-4 rounded bg-destructive/10 border border-destructive/30" /> Booked</div>
                <div className="flex items-center gap-2"><div className="w-4 h-4 rounded bg-slot-locked/10 border border-slot-locked/30" /> Locked</div>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                {MOCK_SLOTS.map((slot) => {
                    const isSelected = selectedSlot === slot.id
                    return (
                        <button
                            key={slot.id}
                            onClick={() => handleSelect(slot)}
                            disabled={slot.state === "booked" || slot.state === "locked"}
                            className={cn(
                                "relative flex flex-col items-center justify-center p-4 rounded-xl border-2 transition-all duration-200 h-20",
                                getSlotStyles(slot.state, isSelected)
                            )}
                        >
                            <span className="font-semibold text-lg">{slot.time}</span>
                            <span className="text-xs opacity-70">₹{slot.price}</span>

                            {slot.state === "peak" && !isSelected && (
                                <span className="absolute -top-2 -right-2 bg-slot-peak text-white text-[10px] px-2 py-0.5 rounded-full font-bold shadow-sm">
                                    PEAK
                                </span>
                            )}

                            {slot.state === "locked" && (
                                <AlertCircle className="absolute top-2 right-2 h-3.5 w-3.5 opacity-50" />
                            )}

                            {isSelected && (
                                <div className="absolute -top-2 -right-2 bg-secondary text-white rounded-full p-1 shadow-sm">
                                    <Check className="h-3 w-3" strokeWidth={3} />
                                </div>
                            )}
                        </button>
                    )
                })}
            </div>

            {selectedSlot && (
                <div className={cn(
                    "flex items-center justify-between p-4 rounded-2xl border bg-card transition-colors duration-300",
                    timeLeft <= 60 ? "border-destructive text-destructive bg-destructive/5" : "border-border"
                )}>
                    <div className="flex items-center gap-3 font-medium">
                        <Clock className={cn("h-5 w-5", timeLeft <= 60 ? "animate-pulse" : "")} />
                        <span>Slot held for</span>
                    </div>
                    <div className="text-xl font-mono font-bold tracking-tight">
                        {formatTime(timeLeft)}
                    </div>
                </div>
            )}
        </div>
    )
}
