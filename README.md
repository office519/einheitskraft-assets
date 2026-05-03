# einheitskraft-assets

CDN-served frontend assets for **einheitskraft.at** Wix Studio site.

## Was hier liegt

Statische CSS- und JavaScript-Dateien, die von Wix Studio Custom Code als externe Resourcen geladen werden — über jsdelivr CDN (kostenlos, public, automatisches Cache-Update).

## Aktuelle Files

| File | Zweck | Wix-Page |
|---|---|---|
| `mein-portal-v3.10.css` | Custom-Code CSS Layer (Brand-Tokens, Section-Annotations, Card-Layout, Lock-Pattern) | `/mein-portal` |
| `mein-portal-v3.10.js` | Custom-Code JS Layer (body-Anchor, Section-Annotation via H2/Body-Text-Match, MutationObserver) | `/mein-portal` |

## jsdelivr-URLs

```
https://cdn.jsdelivr.net/gh/office519/einheitskraft-assets@main/mein-portal-v3.10.css
https://cdn.jsdelivr.net/gh/office519/einheitskraft-assets@main/mein-portal-v3.10.js
```

`@main` zeigt auf die latest commit auf main-branch. Für Versionierung später: Git-Tags nutzen (z.B. `@v3.10`).

## Update-Workflow

1. Edit files direkt auf GitHub (oder lokal committen + pushen)
2. jsdelivr serviert neue Version nach <5 Min automatisch
3. Sofortige Cache-Purge falls nötig:
   ```
   https://purge.jsdelivr.net/gh/office519/einheitskraft-assets@main/mein-portal-v3.10.css
   ```

## Wix Custom Code Snippet

In Wix Studio → Settings → Advanced → Custom Code → Add Custom Code:
- **Place Code in:** Head
- **Add Code to Pages:** Choose specific pages → mein-portal
- **Code:**

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/office519/einheitskraft-assets@main/mein-portal-v3.10.css">
<script src="https://cdn.jsdelivr.net/gh/office519/einheitskraft-assets@main/mein-portal-v3.10.js"></script>
```

## Was NICHT hier rein darf

- API-Keys, Secrets, Tokens (Brevo, Wix REST, Stripe, GoAffPro)
- Customer-Daten
- Server-side Backend-Logic (Velo `.jsw`-Files bleiben in Wix IDE)

Public Repo = jeder kann den Code lesen. Was hier liegt landet ohnehin im Browser des Users (F12 → Sources sichtbar). Kein Sicherheits-Verlust durch Public.

## Source-of-Truth

Das primäre Projekt-Repo (privat) ist im Therapeuten-Dashboard-Workspace bei Florian. Diese CDN-Files werden DORT gepflegt und hier hochgeladen. Bei Konflikt gewinnt das Workspace-Source-File.

---

Maintained by Florian Alexander · Einheitskraft Akademie
