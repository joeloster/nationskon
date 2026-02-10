rm -rf $PWD/db.db
touch $PWD/db.db
sqlite3 $PWD/db.db "

    CREATE TABLE nations (
        id TEXT PRIMARY KEY,
        name TEXT NOT NULL,
        ref TEXT NOT NULL,
        address TEXT NOT NULL,
        lat REAL NOT NULL,
        long REAL NOT NULL,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE admins (
        id TEXT PRIMARY KEY,
        username TEXT NOT NULL,
        password TEXT NOT NULL,
        nation_id TEXT NOT NULL,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (nation_id) REFERENCES nations(id)
    );

    CREATE TABLE queue_updates (
        id TEXT PRIMARY KEY,
        nation_id TEXT NOT NULL,
        queue_range TEXT NOT NULL,
        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (nation_id) REFERENCES nations(id)
    );

    CREATE TABLE nation_status (
        nation_id TEXT PRIMARY KEY,
        one_in_one_out BOOLEAN DEFAULT 0,
        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (nation_id) REFERENCES nations(id)
    );

    INSERT INTO nations (id, name, ref, address, lat, long) VALUES ('9d596d24-9d59-4377-8275-24a7ff6e35c8', 'Lunds Nation', 'lundsnation', 'Agardhsgatan 1, 22351, Lund', 55.703495, 13.199800);
    INSERT INTO nations (id, name, ref, address, lat, long) VALUES ('4a0013c6-9dc7-4d5a-acb0-3ce03df2cf62', 'Blekingska Nationen', 'blekingskanationen', 'Ole Römers väg 14d, 22363, Lund', 55.712805, 13.213409);
    INSERT INTO nations (id, name, ref, address, lat, long) VALUES ('ffcb3a61-b4dd-4cfb-81eb-0fede000ed67', 'Göteborgs Nation', 'göteborgsnation', 'Kajplats 15 Ö:a Mårtensgatan, 22361, Lund', 55.701384, 13.199818);

    CREATE INDEX idx_queue_club_range ON queue_updates(nation_id, updated_at DESC);
"

# när jag skapar admins måste de refrereras till rätt nation, detta får dom välja efter inloggning.
# admins skapas i samarbete med mig. Vem som helst ska inte kunna göra ett konto. Resterande användare har inget konto.
# eftersom en admin har en referens till en nation genom dess id kan jag enkelt koppla rätt uppdateringar till rätt nationer