import {
  Calendar,
  LogOut,
  Mail,
  Phone,
  Trash2,
  X,
} from 'lucide-react';
import { onAuthStateChanged, signInWithPopup, signOut, type User } from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDocs,
  limit,
  orderBy,
  query,
  updateDoc,
  type Timestamp,
} from 'firebase/firestore';
import { useEffect, useState } from 'react';
import {
  auth,
  db,
  googleProvider,
  handleFirestoreError,
  OperationType,
  OWNER_EMAIL,
} from '../lib/firebase';

export type BookingStatus = 'pending' | 'confirmed' | 'completed' | 'cancelled';

interface BookingRecord {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  preferredDate: string;
  projectDetails?: string;
  status: BookingStatus;
  createdAt?: Timestamp | null;
}

interface OwnerBookingsModalProps {
  open: boolean;
  onClose: () => void;
}

const STATUS_OPTIONS: { value: BookingStatus; label: string }[] = [
  { value: 'pending', label: 'Pending' },
  { value: 'confirmed', label: 'Confirmed' },
  { value: 'completed', label: 'Completed' },
  { value: 'cancelled', label: 'Cancelled' },
];

export function OwnerBookingsModal({ open, onClose }: OwnerBookingsModalProps) {
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [bookings, setBookings] = useState<BookingRecord[]>([]);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setAuthReady(true);
    });
    return unsubscribe;
  }, []);

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  const isVerifiedOwner =
    Boolean(user) &&
    user?.emailVerified === true &&
    user?.email?.toLowerCase() === OWNER_EMAIL;

  const fetchBookings = async () => {
    if (!isVerifiedOwner) return;
    setLoading(true);
    setErrorMsg(null);
    const path = 'bookings';
    try {
      const q = query(
        collection(db, path),
        orderBy('createdAt', 'desc'),
        limit(50),
      );
      const snapshot = await getDocs(q);
      const rows: BookingRecord[] = snapshot.docs.map((docSnap) => {
        const data = docSnap.data();
        return {
          id: docSnap.id,
          fullName: String(data.fullName ?? ''),
          email: String(data.email ?? ''),
          phone: String(data.phone ?? ''),
          preferredDate: String(data.preferredDate ?? ''),
          projectDetails:
            typeof data.projectDetails === 'string' ? data.projectDetails : undefined,
          status: (data.status as BookingStatus) ?? 'pending',
          createdAt: data.createdAt ?? null,
        };
      });
      setBookings(rows);
    } catch (error) {
      setErrorMsg('Unable to load booking requests right now.');
      handleFirestoreError(error, OperationType.LIST, path);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (open && authReady && isVerifiedOwner) {
      void fetchBookings();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, authReady, isVerifiedOwner]);

  const handleSignIn = async () => {
    setErrorMsg(null);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch {
      setErrorMsg('Sign-in was cancelled or failed. Please try again.');
    }
  };

  const handleSignOut = async () => {
    await signOut(auth);
    setBookings([]);
  };

  const handleStatusChange = async (bookingId: string, nextStatus: BookingStatus) => {
    setBusyId(bookingId);
    setErrorMsg(null);
    const path = `bookings/${bookingId}`;
    try {
      await updateDoc(doc(db, 'bookings', bookingId), { status: nextStatus });
      setBookings((prev) =>
        prev.map((item) => (item.id === bookingId ? { ...item, status: nextStatus } : item)),
      );
    } catch (error) {
      setErrorMsg('Could not update booking status.');
      handleFirestoreError(error, OperationType.UPDATE, path);
    } finally {
      setBusyId(null);
    }
  };

  const handleDelete = async (bookingId: string) => {
    setBusyId(bookingId);
    setErrorMsg(null);
    const path = `bookings/${bookingId}`;
    try {
      await deleteDoc(doc(db, 'bookings', bookingId));
      setBookings((prev) => prev.filter((item) => item.id !== bookingId));
    } catch (error) {
      setErrorMsg('Could not delete booking request.');
      handleFirestoreError(error, OperationType.DELETE, path);
    } finally {
      setBusyId(null);
    }
  };

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="owner-bookings-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1F0B29]/60 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="relative max-h-[88vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-[#EADAE5] bg-white p-6 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#F0E3EC] pb-4">
          <div>
            <p className="text-xs font-medium text-[#8C3B6B]">Owner Dashboard</p>
            <h3
              id="owner-bookings-title"
              className="mt-1 font-display text-2xl font-bold text-[#2A0E38]"
            >
              Booking Requests
            </h3>
          </div>
          <div className="flex items-center gap-2">
            {user && (
              <button
                type="button"
                onClick={handleSignOut}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#E4CFE0] px-3 py-2 text-xs font-medium text-[#3B174D] hover:bg-[#FAF1F7]"
              >
                <LogOut className="h-3.5 w-3.5" />
                <span>Sign Out</span>
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close bookings panel"
              className="flex h-9 w-9 items-center justify-center rounded-full text-[#3B174D] hover:bg-[#FAF1F7]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div className="mt-6">
          {!authReady ? (
            <p className="py-10 text-center text-sm text-[#6E5A79]">Checking sign-in...</p>
          ) : !user ? (
            <div className="py-10 text-center">
              <p className="text-sm text-[#4C3A57]">
                Sign in with your portfolio owner Google account ({OWNER_EMAIL}) to view and
                manage incoming booking requests.
              </p>
              <button
                type="button"
                onClick={handleSignIn}
                className="mt-5 inline-flex items-center justify-center rounded-xl bg-[#3B174D] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#52216B]"
              >
                Sign in with Google
              </button>
            </div>
          ) : !isVerifiedOwner ? (
            <div className="rounded-2xl border border-[#F3D1E4] bg-[#FCF7FA] p-6 text-center">
              <p className="text-sm font-medium text-[#2A0E38]">Access restricted</p>
              <p className="mt-1 text-xs text-[#6E5A79]">
                Signed in as {user.email}. Only the verified portfolio owner ({OWNER_EMAIL}) can
                read booking requests.
              </p>
            </div>
          ) : loading ? (
            <p className="py-10 text-center text-sm text-[#6E5A79]">Loading bookings...</p>
          ) : bookings.length === 0 ? (
            <div className="rounded-2xl border border-[#EFE2EB] bg-[#FCF7FA] p-8 text-center">
              <p className="font-display text-base font-semibold text-[#2A0E38]">
                No booking requests yet
              </p>
              <p className="mt-1 text-xs text-[#6E5A79]">
                New requests submitted from your portfolio booking form will appear here.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {bookings.map((item) => (
                <div
                  key={item.id}
                  className="rounded-2xl border border-[#EADAE5] bg-[#FCF9FB] p-5"
                >
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <h4 className="font-display text-lg font-semibold text-[#2A0E38]">
                        {item.fullName}
                      </h4>
                      <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#5A4566]">
                        <span className="inline-flex items-center gap-1 tabular-nums">
                          <Calendar className="h-3.5 w-3.5 text-[#8C3B6B]" />
                          {item.preferredDate}
                        </span>
                        <span aria-hidden="true">·</span>
                        <a
                          href={`mailto:${item.email}`}
                          className="inline-flex items-center gap-1 hover:text-[#3B174D]"
                        >
                          <Mail className="h-3.5 w-3.5 text-[#8C3B6B]" />
                          {item.email}
                        </a>
                        <span aria-hidden="true">·</span>
                        <a
                          href={`tel:${item.phone}`}
                          className="inline-flex items-center gap-1 tabular-nums hover:text-[#3B174D]"
                        >
                          <Phone className="h-3.5 w-3.5 text-[#8C3B6B]" />
                          {item.phone}
                        </a>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <select
                        aria-label={`Status for ${item.fullName}`}
                        value={item.status}
                        disabled={busyId === item.id}
                        onChange={(e) =>
                          void handleStatusChange(item.id, e.target.value as BookingStatus)
                        }
                        className="rounded-lg border border-[#E4CFE0] bg-white px-2.5 py-1.5 text-xs font-medium text-[#3B174D] focus:border-[#3B174D] focus:outline-none"
                      >
                        {STATUS_OPTIONS.map((opt) => (
                          <option key={opt.value} value={opt.value}>
                            {opt.label}
                          </option>
                        ))}
                      </select>

                      <button
                        type="button"
                        onClick={() => void handleDelete(item.id)}
                        disabled={busyId === item.id}
                        aria-label={`Delete booking from ${item.fullName}`}
                        className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#EADAE5] bg-white text-[#7A3E65] transition-colors hover:border-[#B42318] hover:text-[#B42318] disabled:opacity-50"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>

                  {item.projectDetails && (
                    <p className="mt-3 border-t border-[#EFE2EB] pt-3 text-sm leading-relaxed text-[#4C3A57]">
                      {item.projectDetails}
                    </p>
                  )}
                </div>
              ))}
            </div>
          )}

          {errorMsg && (
            <p className="mt-4 text-center text-xs font-medium text-[#B42318]">{errorMsg}</p>
          )}
        </div>
      </div>
    </div>
  );
}
