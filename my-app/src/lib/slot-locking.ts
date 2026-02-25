/**
 * Slot Locking Utility Functions
 * Handles slot locking logic with 10-minute expiry
 */

/**
 * Check if a slot lock has expired
 */
export function isLockExpired(lockExpiresAt: string | null): boolean {
  if (!lockExpiresAt) return true;
  return new Date(lockExpiresAt) < new Date();
}

/**
 * Get lock expiry time (10 minutes from now)
 */
export function getLockExpiryTime(): Date {
  const expiry = new Date();
  expiry.setMinutes(expiry.getMinutes() + 10);
  return expiry;
}

/**
 * Format lock expiry time for display
 */
export function formatLockExpiry(lockExpiresAt: string | null): string {
  if (!lockExpiresAt) return '';
  const expiry = new Date(lockExpiresAt);
  const now = new Date();
  const diffMs = expiry.getTime() - now.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffSecs = Math.floor((diffMs % 60000) / 1000);

  if (diffMins <= 0 && diffSecs <= 0) return 'Expired';
  if (diffMins > 0) return `${diffMins}m ${diffSecs}s`;
  return `${diffSecs}s`;
}

/**
 * Release expired locks (should be called periodically)
 */
export async function releaseExpiredLocks(): Promise<void> {
  try {
    const response = await fetch('/api/slots/release-expired', {
      method: 'POST',
    });
    if (!response.ok) {
      console.error('Failed to release expired locks');
    }
  } catch (error) {
    console.error('Error releasing expired locks:', error);
  }
}