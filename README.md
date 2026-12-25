# Spinora Nova – Webbplats för GitHub Pages

Officiell webbplats för **Spinora Nova** (*Utveckling tar form.*), som drivs av **Maria Rundqvist Visser**.

## Uppdatera kontaktuppgifter
Öppna `index.html` och sök efter kommentaren `UPPDATERA KONTAKTUPPGIFTER HÄR` för att byta ut:
- E-postadress (`maria@spinoranova.se`)
- Telefonnummer (`070-000 00 00`)

Kontaktformuläret läser automatiskt e-postadressen från kontaktlänken i `index.html`.

## Publicera på GitHub Pages
1. Skapa ett nytt repository på GitHub (t.ex. `spinoranova`).
2. Initiera git och pusha filerna från den här mappen:
   ```bash
   git init
   git add .
   git commit -m "Skapa webbplats för Spinora Nova"
   git branch -M main
   git remote add origin https://github.com/<ditt-anvandarnamn>/spinoranova.git
   git push -u origin main
   ```
3. Gå till **Settings → Pages** i ditt GitHub-repository.
4. Under **Build and deployment**, välj **Source: Deploy from a branch**, branch `main` och mapp `/ (root)`.
5. Klicka på **Save** – sidan publiceras inom någon minut på `https://<ditt-anvandarnamn>.github.io/spinoranova/`.
