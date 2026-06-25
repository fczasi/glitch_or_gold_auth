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
```

## Uruchomienie testów

```powershell
& "C:\Users\fczasi\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin\node.exe" --test .\work\glitch_or_gold_auth\tests\auth\*.test.js
```

Jeżeli katalog zostanie skopiowany na pulpit jako `C:\Users\fczasi\Desktop\xp_testy`, komenda z poziomu tego katalogu będzie następująca:

```powershell
& "C:\Users\fczasi\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin\node.exe" --test .\tests\auth\*.test.js
```

## Uwagi projektowe

Kod nie używa jeszcze prawdziwej bazy danych. `userRepository.js` jest tymczasowym repozytorium w pamięci, dzięki czemu testy można uruchamiać bez dodatkowej konfiguracji. Hasło nie jest zwracane w danych publicznych użytkownika, a w repozytorium przechowywany jest tylko hash hasła.
