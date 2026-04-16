Технологический стек
- **СУБД:** PostgreSQL (pgAdmin 4)
- **Backend:** ASP.NET Core Web API, Entity Framework Core, Swagger
- **Frontend:** Angular 17+, Angular Material
- **ORM:** Entity Framework Core (Npgsql)

База данных
```sql
-- Таблица test2 в базе данных dbd
CREATE TABLE test2 (
    Id integer NOT NULL GENERATED ALWAYS AS IDENTITY,
    "Name" text NOT NULL,
    "PhoneNumber" text NOT NULL,
    "DateOfBirth" date NOT NULL,
    "Points" integer NOT NULL,
    CONSTRAINT "UserList_pkey" PRIMARY KEY (id)
);
