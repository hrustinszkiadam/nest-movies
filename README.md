# Nestjs Mozi Jegyfoglaló

## Fejlesztői környezet beállítása

### Klónozd a repót

```bash
git clone https://github.com/hrustinszkiadam/nest-movies.git
cd nest-movies
```

### Telepítsd a csomagokat

```bash
npm install
```

### Állítsd be a környezeti változókat

Másold a `.env.example` fájlt `.env` néven

### Indítsd el az adatbázist (beépített docker-compose fájl használatával)

```bash
npm run db:start
```

> Ha saját PostgreSQL szervert használsz, győződj meg róla, hogy a `.env` fájlban a `DATABASE_URL` helyesen van beállítva a helyi adatbázisodhoz.
> Ha már fut egy adatbázis, le lehet állítani az `npm run db:stop` paranccsal.

### Alkalmazd az adatbázis sémát

```bash
npm run db:push
```

### Indítsd el a fejlesztői szervert

```bash
npm run start:dev
```

## Adatbázis seedelése

A weboldalnak beépített, jelszóval (`password=petrik`) védett seedelési funkciója van. Ez feltölti az adatbázist filmekkel.

> A seedelés előtt győződj meg róla, hogy az adatbázis elérhető és a sémaváltozások alkalmazva lettek. A jelszót ehhez a `.env` fájlban is megadhatod a `SEED_PASSWORD` változóval.

Nyisd meg a böngészőt és navigálj a következő URL-re: `http://localhost:3000/seed?password=petrik` (vagy a `.env` fájlban megadott jelszóra).

## Adatbázis kezelése Drizzle Kit-tel

Az adatbázis kezeléséhez a Drizzle Kit eszközt használjuk. Az alábbi parancsok érhetők el:

- `npm run db:push`: Alkalmazza a sémaváltozásokat az adatbázisra.
- `npm run db:studio`: Elindítja a Drizzle Studio-t az adatbázis kezelésére és adatok megjelenítésére.
