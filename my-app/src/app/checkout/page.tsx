"use client"

import React, { useState } from "react"
import { Calendar, Clock, MapPin, Ticket, ShieldCheck } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import TimeSlotGrid from "@/components/booking/TimeSlotGrid"
import PaymentModal from "@/components/booking/PaymentModal"

export default function CheckoutPage() {
    const [selectedPrice, setSelectedPrice] = useState(0)
    const [coupon, setCoupon] = useState("")
    const [showPayment, setShowPayment] = useState(false)

    const convenienceFee = selectedPrice > 0 ? 50 : 0
    const discount = coupon === "MAJESTIC" ? 200 : 0
    const total = selectedPrice > 0 ? selectedPrice + convenienceFee - discount : 0

    return (
        <div className="min-h-screen bg-muted/20 py-10 md:py-16">
            <div className="container mx-auto px-4 max-w-6xl">
                <h1 className="text-3xl md:text-4xl font-bold mb-8" style={{ fontFamily: 'var(--font-outfit)' }}>
                    Complete your booking
                </h1>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-2 space-y-8">
                        <div className="bg-card border border-border/50 rounded-[2rem] p-6 md:p-8 shadow-sm">
                            <h2 className="text-2xl font-semibold mb-6">Select Time Slot</h2>
                            <TimeSlotGrid onSelectAmount={setSelectedPrice} />
                        </div>

                        <div className="bg-card border border-border/50 rounded-[2rem] p-6 md:p-8 shadow-sm">
                            <h2 className="text-2xl font-semibold mb-6">Apply Coupon</h2>
                            <div className="flex gap-3">
                                <div className="relative flex-1">
                                    <Ticket className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                                    <Input
                                        placeholder="Enter coupon code (e.g. MAJESTIC)"
                                        value={coupon}
                                        onChange={(e) => setCoupon(e.target.value.toUpperCase())}
                                        className="pl-12 h-14 rounded-2xl bg-background text-base font-medium uppercase"
                                    />
                                </div>
                                <Button variant="secondary" className="h-14 px-8 rounded-2xl">Apply</Button>
                            </div>
                            {coupon === "MAJESTIC" && (
                                <p className="text-sm font-medium text-primary mt-3 flex items-center gap-1.5">
                                    <ShieldCheck className="h-4 w-4" /> Coupon applied successfully!
                                </p>
                            )}
                        </div>
                    </div>

                    <div className="lg:col-span-1">
                        <div className="bg-card border border-border/50 rounded-[2rem] p-6 md:p-8 shadow-xl sticky top-24">
                            <h2 className="text-xl font-bold mb-6 pb-4 border-b">Booking Summary</h2>

                            <div className="space-y-4 mb-6">
                                <h3 className="font-semibold text-lg">Greenfield Sports Arena</h3>
                                <div className="space-y-3 text-sm text-muted-foreground">
                                    <div className="flex items-center gap-3">
                                        <MapPin className="h-4 w-4 text-foreground/70" />
                                        <span>Andheri West, Mumbai</span>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <Calendar className="h-4 w-4 text-foreground/70" />
                                        <span>Sat, 28th October 2026</span>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <Clock className="h-4 w-4 text-foreground/70" />
                                        <span>1 Hour Duration</span>
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-3 pt-6 border-t pb-6 border-b">
                                <div className="flex justify-between text-sm">
                                    <span className="text-muted-foreground">Turf Price</span>
                                    <span className="font-medium">₹{selectedPrice}</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-muted-foreground">Convenience Fee</span>
                                    <span className="font-medium">₹{convenienceFee}</span>
                                </div>
                                {discount > 0 && (
                                    <div className="flex justify-between text-sm text-primary font-medium">
                                        <span>Discount</span>
                                        <span>-₹{discount}</span>
                                    </div>
                                )}
                            </div>

                            <div className="flex justify-between items-center py-6 text-xl font-bold">
                                <span>Total Amount</span>
                                <span className="text-2xl text-primary">₹{total}</span>
                            </div>

                            <Button
                                className="w-full h-14 text-lg rounded-2xl shadow-lg shadow-primary/20"
                                disabled={selectedPrice === 0}
                                onClick={() => setShowPayment(true)}
                            >
                                Proceed to Payment
                            </Button>
                        </div>
                    </div>
                </div>
            </div>

            <PaymentModal
                isOpen={showPayment}
                onClose={() => setShowPayment(false)}
                amount={total}
            />
        </div>
    )
}
