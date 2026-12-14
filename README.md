# SlizgMC

Prosta strona o klockach i recenzjach LEGO. Nie wymaga instalacji ani budowania — wystarczy otworzyć `index.html` albo uruchomić lokalny serwer:

```sh
python3 -m http.server 8000
```

Strona będzie dostępna pod adresem <http://localhost:8000>.

## Publikacja na GitHub Pages

1. Utwórz repozytorium na GitHubie i wyślij jego zawartość na gałąź `main`.
2. W ustawieniach repozytorium wybierz **Settings → Pages → Build and deployment → Source → GitHub Actions**.
3. Po wypchnięciu zmian workflow `.github/workflows/deploy.yml` opublikuje stronę. Adres znajdziesz w ustawieniach Pages lub w wyniku zadania Actions. Workflow można też uruchomić ręcznie w zakładce Actions.

Strona używa ścieżek względnych, więc działa zarówno pod główną domeną, jak i w podkatalogu repozytorium. Karty filmów to na razie zapowiedzi; tytuły, opisy i linki do prawdziwych filmów można dodać w `index.html`.
