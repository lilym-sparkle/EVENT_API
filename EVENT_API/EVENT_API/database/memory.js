/**
 * Simple in-memory store.
 * NOTE: resets on server restart. Good for development / learning.
 */

const db = {
  users: [
    // Pre-populated admin organizer and attendee (optional)
    // { id: '...', name: 'Org', email: 'org@example.com', password_hash: '...', role: 'organizer', created_at: '...' }
  ],
  events: [
    // example event for convenience (status must be 'published' to be visible in public lists)
    // {
    //   id: 'uuid',
    //   title: 'Sample Concert',
    //   description: 'A fun show',
    //   category: 'music',
    //   venue: 'Town Hall',
    //   venue_name: 'Town Hall',
    //   start_at: '2026-02-20T18:00:00.000Z',
    //   end_at: '2026-02-20T21:00:00.000Z',
    //   capacity: 100,
    //   price_cents: 1000,
    //   organizer_id: 'uuid-of-org',
    //   status: 'published',
    //   created_at: '...',
    //   updated_at: '...'
    // }
  ],
  bookings: [
    // booking objects
  ]
};

export default db;
