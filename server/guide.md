# **Gaana.com clone**

#### **Server**

- database structure

```bash
    > create database gaana
    > use gaana
```

```sql
    > create database gaana
    > use gaana

    > mysql> create table user (id integer primary key auto_increment, firstName varchar(100), lastName varchar(100), email varchar(100), password varchar(100), isActive int(1) default 1, created_timestamp TIMESTAMP default CURRENT_TIMESTAMP);
Query OK, 0 rows affected, 1 warning (0.35 sec)

    > mysql> create table album (id integer primary key auto_increment, title varchar(100), artistId integer, thumbnail varchar(100), duration varchar(10), created_timestamp TIMESTAMP default CURRENT_TIMESTAMP);
Query OK, 0 rows affected (0.05 sec)

    --  OLDER
--     > mysql> create table song (id integer primary key auto_increment, title varchar(100), albumId integer, artistId integer, thumbnail varchar(100), duration varchar(10), created_timestamp TIMESTAMP default CURRENT_TIMESTAMP);
-- Query OK, 0 rows affected (0.04 sec)

        -- MIDDLE
    -- > mysql> create table song (id integer primary key auto_increment, title varchar(100), albumId integer, artistId integer, thumbnail varchar(100), songFile varchar(100), duration varchar(10), created_timestamp TIMESTAMP default CURRENT_TIMESTAMP);
    -- Query OK, 0 rows affected (0.04 sec)

        --  LATEST
    > mysql> create table song (id integer primary key auto_increment, title varchar(100), albumId integer, artistId integer, songFile varchar(100), duration varchar(10), created_timestamp TIMESTAMP default CURRENT_TIMESTAMP);
    Query OK, 0 rows affected (0.04 sec)

    > mysql> create table artist (id integer primary key auto_increment, firstName varchar(100), lastName varchar(100), thumbnail varchar(100), create_timestamp TIMESTAMP default CURRENT_TIMESTAMP);
Query OK, 0 rows affected (0.14 sec)
```

- express application

```bash
    > mkdir server
    > cd server
    > npm install express mysql2 crypto-js multer cors
```

#### **Client**