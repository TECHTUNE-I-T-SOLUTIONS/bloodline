-- Sample data for BLOODLINE
insert into public.categories (name, slug, description) values
  ('Love & Dating', 'love-dating', 'Dating, courtship and the early stages of love.'),
  ('Marriage', 'marriage', 'Commitment, partnership and building a life together.'),
  ('Heartbreak & Healing', 'heartbreak-healing', 'Grief, loss and moving forward.'),
  ('Personal Stories', 'personal-stories', 'First-person accounts and reflections.');

insert into public.articles (title, slug, excerpt, content, cover_image, category_id, status, published_at) values
(
  'The Quiet Power of Listening',
  'the-quiet-power-of-listening',
  'Why the best conversations rarely start with advice.',
  '# The Quiet Power of Listening\n\nLove is not only what we say. It is how we listen.\n\n> The most important thing we can offer another person is our attention.\n\n## What listening really means\n\nWhen someone shares a fear or a hope, they are not asking for a solution. They are asking to be heard.\n\n![A calm evening scene](/bloodline-logo.png)',
  '/bloodline-logo.png',
  (select id from public.categories where slug = 'love-dating'),
  'published',
  now() - interval '3 days'
),
(
  'Building a Home, Not Just a Relationship',
  'building-a-home-not-just-a-relationship',
  'Marriage is a daily choice, not a single moment.',
  '# Building a Home, Not Just a Relationship\n\nA relationship is built in the small moments: the morning coffee, the honest apology, the shared silence.\n\n## The foundation\n\nTrust is the foundation. Without it, even the strongest feelings can drift apart.',
  null,
  (select id from public.categories where slug = 'marriage'),
  'published',
  now() - interval '2 days'
),
(
  'Healing After a Breakup',
  'healing-after-a-breakup',
  'Heartbreak is not the end of the story.',
  '# Healing After a Breakup\n\nGrief is not weakness. It is love that has changed shape.\n\n## What helped me\n\nGiving myself permission to feel, and leaning on people who listen.',
  null,
  (select id from public.categories where slug = 'heartbreak-healing'),
  'published',
  now() - interval '1 day'
),
(
  'Draft: A First Date That Went Wrong',
  'draft-a-first-date-that-went-wrong',
  'Work in progress — do not publish yet.',
  '# Draft\n\nThis article is still being written.',
  null,
  (select id from public.categories where slug = 'love-dating'),
  'draft',
  null
);
