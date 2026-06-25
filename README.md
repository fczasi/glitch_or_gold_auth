# Glitch or Gold - struktura modułu rejestracji i logowania

Ten katalog zawiera uporządkowaną wersję kodu dla funkcjonalności kont użytkowników w portalu Glitch or Gold.

## Struktura

```text
src/auth/
  authMessages.js          - wspólne komunikaty zwracane przez moduł kont
  index.js                 - główny punkt eksportu modułu auth
  loginUser.js             - logika logowania użytkownika
  loginValidator.js        - walidacja formularza logowania
  passwordService.js       - hashowanie i sprawdzanie hasła
  publicUser.js            - usuwanie danych wrażliwych z odpowiedzi
  registerUser.js          - logika rejestracji użytkownika
  registrationValidator.js - walidacja formularza rejestracji
  sessionService.js        - tworzenie sesji po zalogowaniu
  userRepository.js        - tymczasowe repozytorium użytkowników w pamięci

tests/auth/
  registerUser.test.js     - testy rejestracji
  loginUser.test.js        - testy logowania

src/filters/
  filterGames.js           - główna funkcja filtrowania listy gier
  filterPredicates.js      - warunki filtrowania po tytule, platformie, gatunku i ocenie
  sortGames.js             - sortowanie wyników
  filterConfig.js          - domyślna konfiguracja filtrów i typy sortowania
  index.js                 - główny punkt eksportu modułu filtrów

tests/filters/
  filterGames.test.js      - testy filtrowania i sortowania gier
```

## Uruchomienie testów

```powershell
& "C:\Users\fczasi\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin\node.exe" --test .\work\glitch_or_gold_auth\tests\auth\*.test.js
```

Uruchomienie wszystkich testów, razem z filtrami:

```powershell
& "C:\Users\fczasi\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin\node.exe" --test .\work\glitch_or_gold_auth\tests\**\*.test.js
```

Jeżeli katalog zostanie skopiowany na pulpit jako `C:\Users\fczasi\Desktop\xp_testy`, komenda z poziomu tego katalogu będzie następująca:

```powershell
& "C:\Users\fczasi\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin\node.exe" --test .\tests\auth\*.test.js
```

Wszystkie testy po skopiowaniu katalogu:

```powershell
& "C:\Users\fczasi\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin\node.exe" --test .\tests\**\*.test.js
```

## Uwagi projektowe

Kod nie używa jeszcze prawdziwej bazy danych. `userRepository.js` jest tymczasowym repozytorium w pamięci, dzięki czemu testy można uruchamiać bez dodatkowej konfiguracji. Hasło nie jest zwracane w danych publicznych użytkownika, a w repozytorium przechowywany jest tylko hash hasła.

Moduł filtrów również działa na danych w pamięci. Jest przygotowany tak, aby później można było podłączyć go do listy gier widocznej w prototypie strony.
