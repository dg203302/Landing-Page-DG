Rules for this project:
- Weekly articles use a single bilingual database record and explicit editorial approval; this prevents mismatched translations and accidental publication.
- AI generation runs only in the article Edge Function, with a database lease and one durable job per local week; this prevents duplicate spending across manual and scheduled calls.
- Article source facts are a curated snapshot of public portfolio material, not visitor inputs; this keeps generated claims grounded and limits prompt injection.