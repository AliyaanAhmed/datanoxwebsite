# Batch 5: already applied

The 119 changed files were extracted into this folder on 21 August 2026.
There is nothing to unpack. The earlier version of this note told you to
extract an archive; that is done, and the archive has been moved into
`_to_delete/batch5-archive/`.

The changes are **not committed**, so `git status` shows the whole batch and
you can read the diff in VS Code before deciding.

## To see it

```
npm install
npm run dev
```

Then open http://localhost:3000

## To check it

```
npm run build
npm run verify
```

`npm run build` now **fails** on repetition rather than warning. It currently
reports zero, so a failure means something a later edit introduced. Use
`GUARDS_SOFT=1 npm run build` to drop back to warnings during a large content
change, and take it off before committing.

## To publish

The app runs on Vercel's Next.js runtime. Follow `CUTOVER.md`, which covers
the 27 redirects, security headers, storage connection and Search Console.

Before enabling live forms, follow `LEAD-CAPTURE.md`:

1. Create and connect a **Private** Vercel Blob store. The current store in the
   dashboard is Public and must not receive contact details.
2. Set `SITE_INDEXABLE=true` in the Production environment.

Until private storage is connected, forms report a submission failure rather
than showing a false confirmation. Blob storage does not send notification
emails; choose an email provider if the team needs alerts.
