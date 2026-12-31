# Inside Tuki

A bilingual game for families and classrooms about AI and feelings.

- [עברית](https://insidetuki.com/) · [English](https://insidetuki.com/en/)
- [Note Detectives](https://insidetuki.com/detectives/) · [Classroom game](https://insidetuki.com/class/)
- [For teachers](https://insidetuki.com/en/#classroom)

The site runs as static files on GitHub Pages. The toys use prepared examples and the classroom game stores its state on the device. No chat service, analytics script or account is required. The email and share links open external apps only when selected.

For local testing, run `python3 -m http.server 8000 --bind 127.0.0.1` in the repository root. Test both languages, the classroom route, the note game and the two activity downloads. Keep the existing `/class/` path stable for printed QR codes.
