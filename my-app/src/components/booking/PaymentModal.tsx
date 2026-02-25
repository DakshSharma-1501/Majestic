"use client"

import React, { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { CheckCircle2, Loader2, CreditCard, ShieldCheck } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function PaymentModal({ isOpen, onClose, amount }: { isOpen: boolean, onClose: () => void, amount: number }) {
    const [status, setStatus] = useState<"idle" | "processing" | "success">("idle")

    const handlePay = () => {
        setStatus("processing")
        setTimeout(() => {
            setStatus("success")
            setTimeout(() => {
                onClose()
                setStatus("idle")
                // Would normally redirect here
            }, 2000)
        }, 2000)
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
                        className="fixed left:1/2 top-1/2 z-50 w-full max-w-sm -translate-x-1/2 -translate-y-1/2 px-4 shadow-2xl"
                    >
                        <div className="overflow-hidden rounded-3xl border border-border/50 bg-card p-6 flex flex-col items-center justify-center text-center gap-6 relative">

                            {status === "idle" && (
                                <>
                                    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-secondary/10 text-secondary mb-2">
                                        <CreditCard className="h-8 w-8" />
                                    </div>
                                    <div>
                                        <h2 className="text-2xl font-bold tracking-tight">Complete Payment</h2>
                                        <p className="text-muted-foreground text-sm mt-2">
                                            You are about to pay <span className="font-bold text-foreground">₹{amount}</span> for your booking.
                                        </p>
                                    </div>

                                    <div className="w-full bg-muted/50 rounded-xl p-4 flex items-center gap-3 text-sm text-left border border-border/50">
                                        <ShieldCheck className="h-8 w-8 text-primary" />
                                        <div>
                                            <div className="font-semibold">Secure Payment</div>
                                            <div className="text-muted-foreground text-xs">This is a mock payment modal. No real money is processed.</div>
                                        </div>
                                    </div>

                                    <div className="flex w-full gap-3 mt-2">
                                        <Button variant="outline" className="flex-1 rounded-xl" onClick={onClose}>Cancel</Button>
                                        <Button className="flex-1 rounded-xl shadow-lg shadow-primary/20" onClick={handlePay}>Pay ₹{amount}</Button>
                                    </div>
                                </>
                            )}

                            {status === "processing" && (
                                <div className="py-10 flex flex-col items-center gap-4">
                                    <Loader2 className="h-12 w-12 text-primary animate-spin" />
                                    <h3 className="text-xl font-semibold">Processing Payment...</h3>
                                    <p className="text-sm text-muted-foreground">Please do not close this window.</p>
                                </div>
                            )}

                            {status === "success" && (
                                <motion.div
                                    initial={{ scale: 0.8, opacity: 0 }}
                                    animate={{ scale: 1, opacity: 1 }}
                                    className="py-10 flex flex-col items-center gap-4"
                                >
                                    <div className="h-20 w-20 rounded-full bg-primary/10 flex items-center justify-center">
                                        <CheckCircle2 className="h-10 w-10 text-primary" />
                                    </div>
                                    <h3 className="text-2xl font-bold text-primary">Payment Successful!</h3>
                                    <p className="text-sm text-muted-foreground">Your booking is confirmed.</p>
                                </motion.div>
                            )}

                        </div>
                    </motion.div>
                </React.Fragment>
            )}
        </AnimatePresence>
    )
}
