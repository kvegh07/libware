# Végpontok

## books

| Végpont | Metódus | Auth | CRUD | Leírás |
| - | - | - | - | - |
| /books | GET | igen | read | Könyvek lekérése |
| /books | POST | igen | create | Új könyv felvétele |
| /books/:id | PUT | igen | update | Könyv frissítése |
| /books/:id | DELETE | igen | delete | Könyv törlése |


### Könyvek lekérdezése

* /api/books GET

### Új könyv felvétele

* /api/books POST

```json
{
	"isbn": "abc123",
	"title": "Smaragd",
	"author": "Peti",
	"totalCopies": 1
}
```

### Könyv frissítése

* /api/books/4 PUT

```json
{
	"isbn": "abc123",
	"title": "Smaragd",
	"author": "Peti",
	"totalCopies": 1
}
```

### Könyv törlése

* /api/books/4 DELETE

```json
{
	"isbn": "abc123",
	"title": "Smaragd",
	"author": "Peti",
	"totalCopies": 1
}
```

## customers

| Végpont | Metódus | Auth | CRUD | Leírás |
| - | - | - | - | - |
| /customers | GET | igen | read | Ügyfelek lekérése |
| /customers | POST | igen | create | Új Ügyfél felvétele |
| /customers/:id | PUT | igen | update | Ügyfél frissítése |
| /customers/:id | DELETE | igen | delete | Ügyfél törlése |


### Ügyfelek lekérdezése

* /api/books GET

### Új könyv felvétele

* /api/customers POST

```json
{
	"idNumber": "abc123",
	"fullname": "Peti",
	"email": "peti@green.lan",
}
```

### Könyv frissítése

* /api/customers/4 PUT

```json
{
	"idNumber": "abc123",
	"fullname": "Peti",
	"email": "peti@green.lan",
}
```

### Könyv törlése

* /api/customers/4 DELETE

```json
{
	"isbn": "abc123",
	"title": "Smaragd",
	"author": "Peti",
	"totalCopies": 1
}
```