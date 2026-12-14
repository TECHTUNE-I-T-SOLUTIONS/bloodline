# Supabase Email Templates for BLOODLINE

Paste these into Supabase Dashboard → Authentication → Email Templates.

## Confirm signup
Subject: Confirm your BLOODLINE admin account

```html
<div style="font-family:Manrope,Arial,sans-serif;background:#faf6f0;padding:32px;">
  <div style="max-width:560px;margin:0 auto;background:#fff;border:1px solid #eee;border-radius:12px;padding:32px;">
    <h1 style="font-family:'Libre Baskerville',serif;color:#8F1A1D;margin:0 0 12px;">Welcome to BLOODLINE</h1>
    <p style="color:#333;line-height:1.6;">Confirm your admin account by clicking the button below.</p>
    <p style="margin:24px 0;">
      <a href="{{ .ConfirmationURL }}" style="background:#8F1A1D;color:#fff;padding:12px 24px;border-radius:999px;text-decoration:none;font-weight:600;">Confirm account</a>
    </p>
    <p style="color:#888;font-size:12px;">If you didn't request this, ignore this email.</p>
  </div>
</div>
```

## Reset password
Subject: Reset your BLOODLINE admin password

```html
<div style="font-family:Manrope,Arial,sans-serif;background:#faf6f0;padding:32px;">
  <div style="max-width:560px;margin:0 auto;background:#fff;border:1px solid #eee;border-radius:12px;padding:32px;">
    <h1 style="font-family:'Libre Baskerville',serif;color:#8F1A1D;margin:0 0 12px;">Reset your password</h1>
    <p style="color:#333;line-height:1.6;">Click below to set a new password for your BLOODLINE admin account.</p>
    <p style="margin:24px 0;">
      <a href="{{ .ConfirmationURL }}" style="background:#8F1A1D;color:#fff;padding:12px 24px;border-radius:999px;text-decoration:none;font-weight:600;">Reset password</a>
    </p>
    <p style="color:#888;font-size:12px;">If you didn't request this, ignore this email.</p>
  </div>
</div>
```
