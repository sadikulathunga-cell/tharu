# T-REX Photography Site

A polished photography website with public photographer profiles, searchable directory listings, and an OTP-ready signup flow.

## Real OTP setup

To enable real SMS OTP, you need a backend endpoint that talks to a provider such as Twilio or Firebase Phone Auth.

### Recommended setup
- Use Twilio Verify or Firebase Phone Auth for real SMS delivery.
- Create these endpoints:
  - POST /api/send-otp
  - POST /api/verify-otp

The site is already wired to call those endpoints from the signup flow.

## Publish to GitHub Pages

1. Create a GitHub repository and push these files to the repository root.
2. In the repository settings, open Pages.
3. Set the source to GitHub Actions.
4. The workflow in [.github/workflows/deploy.yml](.github/workflows/deploy.yml) will build and publish the site automatically.

## Files
- [index.html](index.html)
- [styles.css](styles.css)
- [script.js](script.js)
