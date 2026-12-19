# Booking Request Security Specification

## 1. Data Invariants
- A booking request in `/bookings/{bookingId}` MUST have a safe alphanumeric ID (`^[a-zA-Z0-9_-]+$`, max length 128).
- Visitors (unauthenticated or authenticated) may ONLY `create` a new booking request with `status == 'pending'` and `createdAt == request.time`.
- All PII (`fullName`, `email`, `phone`, `projectDetails`) is strictly isolated: `get`, `list`, `update`, and `delete` are forbidden to anyone except the verified portfolio owner (`kk6936868@gmail.com` with `email_verified == true`).
- Shadow fields are blocked on `create` via `hasAll` + `hasOnly`, and updates only allow changing `status` via `affectedKeys().hasOnly(['status'])`.
- Every string field enforces strict `.size()` bounds and format regexes matching `firebase-blueprint.json`.

## 2. The "Dirty Dozen" Payloads (All Must Fail with PERMISSION_DENIED)
1. **Shadow field on create**: `{ fullName, email, phone, preferredDate, status: 'pending', createdAt: serverTimestamp(), isVerified: true }`
2. **Pre-confirmed status on create**: `{ fullName, email, phone, preferredDate, status: 'confirmed', createdAt: serverTimestamp() }`
3. **Spoofed timestamp on create**: `{ fullName, email, phone, preferredDate, status: 'pending', createdAt: '2020-01-01T00:00:00Z' }`
4. **Invalid email format**: `{ fullName: 'Aarav', email: 'not-an-email', phone: '9876543210', preferredDate: '2026-12-25', status: 'pending', createdAt: serverTimestamp() }`
5. **Oversized fullName (>100 chars)**: `{ fullName: 'A'.repeat(101), ... }`
6. **Oversized projectDetails (>1000 chars)**: `{ ..., projectDetails: 'x'.repeat(1001) }`
7. **Invalid phone characters**: `{ ..., phone: 'abc<script>' }`
8. **Malformed preferredDate**: `{ ..., preferredDate: '25/12/2026' }`
9. **Poisoned document ID**: `/bookings/bad..id$with%chars`
10. **Unauthenticated read/list**: `getDocs(collection(db, 'bookings'))` without owner auth
11. **Email spoof without email_verified**: Owner email claim with `email_verified: false` reading `/bookings`
12. **Owner updating immutable PII**: Admin changing `email` or `fullName` via `updateDoc`
