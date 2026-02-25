'use client';

import { useState, useEffect } from 'react';
import type { Slot, SlotTemplate } from '@/types/database';

interface SlotWithTemplate extends Slot {
  slot_template?: SlotTemplate;
}

interface SlotGridProps {
  slots: SlotWithTemplate[];
  selectedSlots: string[];
  onSlotSelect: (slotId: string) => void;
  loading?: boolean;
}

export default function SlotGrid({
  slots,
  selectedSlots,
  onSlotSelect,
  loading = false,
}: SlotGridProps) {
  const formatTime = (timeString: string) => {
    const [hours, minutes] = timeString.split(':');
    const hour = parseInt(hours, 10);
    const ampm = hour >= 12 ? 'PM' : 'AM';
    const displayHour = hour % 12 || 12;
    return `${displayHour}:${minutes} ${ampm}`;
  };

  const getSlotStatus = (slot: SlotWithTemplate) => {
    if (slot.status === 'booked') return 'booked';
    if (slot.status === 'locked') return 'locked';
    return 'available';
  };

  const handleSlotClick = (slot: SlotWithTemplate) => {
    const status = getSlotStatus(slot);
    if (status === 'available') {
      onSlotSelect(slot.id);
    }
  };

  if (loading) {
    return (
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
        {[...Array(10)].map((_, i) => (
          <div
            key={i}
            className="h-24 bg-gray-100 dark:bg-gray-800 animate-pulse rounded-2xl"
          />
        ))}
      </div>
    );
  }

  if (slots.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gray-100 dark:bg-gray-800 mb-4">
          <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <p className="text-gray-600 dark:text-gray-400 text-lg">No slots available for this date</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
      {slots.map((slot) => {
        const status = getSlotStatus(slot);
        const isSelected = selectedSlots.includes(slot.id);
        const isAvailable = status === 'available';
        const isLocked = status === 'locked';
        const isBooked = status === 'booked';

        const timeRange = slot.slot_template
          ? `${formatTime(slot.slot_template.start_time)} - ${formatTime(slot.slot_template.end_time)}`
          : 'N/A';

        let className = 'relative p-4 rounded-2xl border-2 transition-all duration-200 text-center group ';
        
        if (isSelected) {
          className += 'bg-blue-600 dark:bg-blue-500 border-blue-600 dark:border-blue-500 text-white shadow-lg scale-105';
        } else if (isBooked) {
          className += 'bg-gray-100 dark:bg-gray-800 border-gray-200 dark:border-gray-700 text-gray-400 dark:text-gray-600 cursor-not-allowed opacity-60';
        } else if (isLocked) {
          className += 'bg-yellow-50 dark:bg-yellow-900/20 border-yellow-300 dark:border-yellow-700 text-yellow-800 dark:text-yellow-300 cursor-not-allowed';
        } else {
          className += 'bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white hover:border-blue-500 dark:hover:border-blue-400 hover:shadow-lg cursor-pointer hover:scale-105 active:scale-95';
        }

        return (
          <button
            key={slot.id}
            onClick={() => handleSlotClick(slot)}
            disabled={!isAvailable}
            className={className}
          >
            {isSelected && (
              <div className="absolute top-2 right-2">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
              </div>
            )}
            <div className="flex flex-col items-center">
              <span className={`font-semibold text-sm mb-1 ${isSelected ? 'text-white' : ''}`}>
                {timeRange.split(' - ')[0]}
              </span>
              <span className="text-xs opacity-75 mb-2">to</span>
              <span className={`font-semibold text-sm mb-2 ${isSelected ? 'text-white' : ''}`}>
                {timeRange.split(' - ')[1]}
              </span>
              <span className={`text-xs font-medium ${isSelected ? 'text-white/90' : 'text-gray-600 dark:text-gray-400'}`}>
                ₹{slot.price}
              </span>
              {isLocked && (
                <span className="text-xs mt-1 opacity-75">Locked</span>
              )}
              {isBooked && (
                <span className="text-xs mt-1 opacity-75">Booked</span>
              )}
            </div>
          </button>
        );
      })}
    </div>
  );
}