# CalSnap website deployment

The website is the `eds-leo/calsnap-website` repository. Vercel deploys the
`main` branch to `https://calsnap.me/` automatically. Review changes with
`npm run build`, `npm run lint`, and `npm run start -- --port 3100` before
pushing. The legal, contact, referral, and Circle invitation pages all share
the CalSnap light and dark visual theme.

## Circle invitations

`/circle/<32-character-token>` is a server-rendered landing page. It never
connects friends; the visitor opens CalSnap and confirms the request there.
Set `CALSNAP_SUPABASE_ANON_KEY` in the Vercel project to the public Supabase
anon/publishable key for the CalSnap project. `CALSNAP_SUPABASE_URL` is optional
and defaults to `https://api.calsnap.me`. The server uses the anon key only to
call `preview_circle_friend_invite`, which returns the inviter's Circle display
name for an unexpired invitation. If the key or RPC is unavailable, the page gives a generic app
handoff and explains that the app will check the invitation. Do not enable
Circle sharing in the app until that RPC, valid and expired previews, QR
scanning, and signed-out resume pass on a signed device.

The invitation route is no-index and no-store, with a no-referrer header in
`vercel.json`. Do not put the token in analytics events, third-party image
URLs, or a public page cache.
