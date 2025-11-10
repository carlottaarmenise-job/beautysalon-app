# Beauty Salon App

Un'app completa per la prenotazione di servizi di bellezza sviluppata con React Native ed Expo.

## Caratteristiche

- 🔐 Autenticazione utente
- 🏠 Home con servizi top e specialisti
- 💅 Catalogo servizi completo
- 📅 Sistema di prenotazione con calendario
- 👤 Profilo utente
- 📋 Gestione prenotazioni

## Installazione

1. Installa le dipendenze:
```bash
npm install
```

2. Avvia il progetto:
```bash
npm start
```

3. Scansiona il QR code con Expo Go (Android) o Camera (iOS)

## Comandi disponibili

- `npm start` - Avvia Expo
- `npm run android` - Avvia su Android
- `npm run ios` - Avvia su iOS
- `npm run web` - Avvia su web

## Struttura del progetto

```
beautysalon-app/
├── screens/           # Schermate dell'app
│   ├── AuthScreen.js
│   ├── HomeScreen.js
│   ├── ServicesScreen.js
│   ├── BookingScreen.js
│   ├── ProfileScreen.js
│   └── BookingsListScreen.js
├── App.js            # Entry point
├── package.json
└── app.json
```

## Tecnologie utilizzate

- React Native 0.74
- Expo ~51.0
- React Navigation 6
- React Native Calendars
- Expo Vector Icons

## Compatibilità

✅ iOS
✅ Android
✅ Expo Go
✅ EAS Build
