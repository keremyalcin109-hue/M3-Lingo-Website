# M3-Lingo Firestore Security Specification

## 1. Data Invariants
1. A learner profile document at `/users/{userId}` can only be read, created, or updated by the verified Google-authenticated user whose `request.auth.uid == userId`.
2. `list` queries on `/users` are strictly denied to prevent user enumeration.
3. `uid` inside the document must always equal `request.auth.uid`, match `^[a-zA-Z0-9_\-]+$`, and remain immutable after creation.
4. `programMode` must be strictly `'standard'` or `'cyd'`; `secondaryTrackId` must remain empty or a valid bounded track ID (`<= 40` chars) distinct from `primaryTrackId` when in `'cyd'` mode.
5. `completedIds` array is strictly capped at `<= 500` items; `xp`, `streak`, `hearts`, and `dailyGoalLessons` have strict numeric ranges.
6. `createdAt` must equal `request.time` on create and remain immutable on update; `updatedAt` must equal `request.time` on both create and update.

## 2. Adversarial Payloads ("Dirty Dozen" Rejected with PERMISSION_DENIED)
1. Unauthenticated read/write to `/users/uid123`.
2. Authenticated user `uidA` attempting `get` or `update` on `/users/uidB`.
3. Any user attempting `list` on `/users`.
4. Profile create with `request.auth.token.email_verified == false`.
5. Profile create with mismatched `uid: "otherUser"` inside payload.
6. Shadow field injection (`isAdmin: true` or `role: "admin"`).
7. Oversized `userId` path parameter (`> 128` chars or special chars).
8. Invalid `programMode: "admin_mode"` outside `['standard', 'cyd']`.
9. Oversized `displayName` (`> 80` chars) or `completedIds` exceeding 500 entries.
10. Client-forged `createdAt` or `updatedAt` timestamp not equal to `request.time`.
11. Modifying immutable fields (`uid` or `createdAt`) during `update`.
12. Setting invalid `hearts: 99` or negative `xp: -50`.
