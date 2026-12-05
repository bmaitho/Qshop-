-- TILL DAWN 2.0 gate tickets on UniHive (Sat 5 Dec 2026).
-- Online (Passly) is sold out; at the gate people scan the desk QR
-- (unihive.shop/gate), create a UniHive account and buy here.
-- To change the price, edit "price" below and run again.
begin;

insert into public.events (title, description, event_date, event_time, venue, status, slug, price, rsvp_enabled, image_url, sell_tickets_on_unihive, ticket_tiers)
values (
  'TILL DAWN 2.0',
  'MCM × METANOIA × UniHive. Gate tickets on UniHive. Skate City, Diamond Plaza, Parklands — 12PM till 3AM.',
  '2026-12-05', '12:00:00', 'Skate City, Parklands', 'upcoming', 'till-dawn-2', 1000, false,
  '/collabs/till-dawn/poster.webp', true,
  '[{"name": "Gate ticket", "price": 1000, "admits": 1, "no_promo": true, "sold": 0}, {"name": "Duo gate ticket", "price": 1800, "admits": 2, "no_promo": true, "sold": 0}]'::jsonb
)
on conflict (slug) do update set
  sell_tickets_on_unihive = true,
  ticket_tiers = excluded.ticket_tiers,
  price = excluded.price,
  status = 'upcoming',
  event_date = excluded.event_date,
  event_time = excluded.event_time,
  venue = excluded.venue;

commit;
