# Pogoda — prosty podgląd prognozy pogody

Instrukcje uruchomienia (bez bundlera):

- Otwórz `pogoda/index.html` w przeglądarce (najlepiej przez serwer lokalny, np. `Live Server` w VS Code),
- Aplikacja korzysta z CDN (esm.sh) dla React — nie wymaga instalacji paczek.

Funkcje:
- Geokodowanie przez Nominatim OpenStreetMap (wpisz np. "Warsaw, Poland" i kliknij Szukaj).
- Pobiera aktualną pogodę + 7-dniową prognozę z Open-Meteo.

Uwaga: żeby uniknąć ograniczeń CORS podczas otwierania pliku bez serwera, uruchom prosty serwer plików w katalogu `pogoda`:

Windows PowerShell:

```powershell
python -m http.server 5173
# albo jeśli masz node: npx http-server -p 5173
```

Następnie otwórz http://localhost:5173/
