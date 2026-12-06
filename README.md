# Campus Brew Cafe

CSI-513 Mobile Application Development - Assignment 1

Name: Muhammad Awais  |  Roll no: 241947

An Expo Router app that shows the cafe menu in a FlatList, displays each item in a
`MenuCard` component, and keeps a running order count and total.

## Run

```bash
npm install
npx expo start
```

## Files

| File | Purpose |
|---|---|
| `src/app/_layout.tsx` | Expo Router root layout |
| `src/app/index.js` | Menu screen: FlatList, item count, order total, `handleClear` |
| `src/components/MenuCard.js` | Card with name, price and details |

---

## Part B: Where should the cafe keep its data?

### Q4. Know your databases

| | AsyncStorage | SQLite | Supabase | Firebase Firestore |
|---|---|---|---|---|
| **Storage structure** | Key-value, object-based | Tabular SQL | Tabular SQL (Postgres) | Object-based NoSQL documents |
| **Best data type** | Flexible, small values | Structured, relational | Structured, relational | Flexible, nested documents |
| **Offline support** | Works fully offline | Works fully offline | Needs internet connection | Offline cache on mobile |
| **Ideal use case** | Settings, tokens, small preferences | Large structured local data | Shared data, auth, backend | Real-time synced app data |
| **Scalability** | Small data only | Large, single device | Scales well, server-side | Scales automatically, cloud |

Documentation links:

- AsyncStorage: https://react-native-async-storage.github.io/async-storage/
- SQLite (expo-sqlite): https://docs.expo.dev/versions/latest/sdk/sqlite/
- Supabase: https://supabase.com/docs
- Firebase Firestore: https://firebase.google.com/docs/firestore

### Q5. Decide for the cafe

| Data | Database | Reason (from the table) |
|---|---|---|
| a) Menu and prices (owner changes daily) | Firebase Firestore | Cloud database with real-time sync, so a change by the owner reaches every student's phone without an app update. |
| b) Student's favourite items | AsyncStorage | Favourites are a small key-value list that stays on the phone and works fully offline. |
| c) Cart before the order is placed | AsyncStorage | The cart is temporary, small and flexible, so a simple local key-value store is enough and it survives an app restart. |
| d) Confirmed orders (staff must see) | Supabase | Orders are structured tabular data that must be shared with staff, and Supabase is a scalable SQL database in the cloud. |
| e) Student's login session | AsyncStorage | A session token is a small value that must stay on the phone and be readable offline. |

### Internet down for an hour

**Still work:** (b) favourites, (c) cart and (e) login session, because AsyncStorage keeps them on the phone.

**Stop:** (a) menu and prices, because Firestore cannot be reached to load them, and (d) confirmed orders, because Supabase cannot receive them.

**Change to make fewer things stop:** keep a local copy of the menu in SQLite on the phone and refresh it from Firestore whenever the internet is available. From the table, SQLite works fully offline, so the menu (a) keeps working during the outage. Only (d) confirmed orders now stops, which is acceptable because staff cannot see an order without the internet anyway. The trade-off is that the saved menu may be out of date until the phone reconnects.