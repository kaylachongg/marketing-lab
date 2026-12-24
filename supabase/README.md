# Connecting Supabase

**Status: prepared, not connected.** The app saves to the browser today. The migration here has not been run against a Supabase project.

The interface only uses `ProgressRepository` (`src/lib/store/repository.ts`): `load`, `save`, `clear` and `onExternalChange`. To switch:

1. Create a Supabase project and run `migrations/0001_user_state.sql`.
2. Copy `.env.example` to `.env.local` and fill in both values. Use the publishable key, never the secret key.
3. `npm install @supabase/supabase-js @supabase/ssr` and add a sign-in page. Row level security needs a signed-in user.
4. Write a `SupabaseRepository` that implements the interface. `load` selects the row and passes `state` through `parseState`. `save` upserts it, and should be debounced because the app saves on every change.
5. Return it from `getRepository()` when someone is signed in.
6. On first sign-in, offer to upload what's already in the browser. Settings can export and restore the same JSON.

One JSON document is enough for a personal app. If you later need coaching, sharing or reporting across people, split portfolio items and missions into their own tables.
