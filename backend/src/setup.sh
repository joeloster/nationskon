rm -rf $PWD/db.db
touch $PWD/db.db
sqlite3 $PWD/db.db "

    CREATE TABLE nations (
        id TEXT PRIMARY KEY,
        name TEXT NOT NULL,
        adress TEXT NOT NULL,
        lat TEXT NOT NULL,
        long TEXT NOT NULL,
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

    CREATE INDEX idx_queue_club_range ON queue_updates(nation_id, updated_at DESC);
"

# när jag skapar admins måste de refrereras till rätt nation, detta får dom välja efter inloggning.
# admins skapas i samarbete med mig. Vem som helst ska inte kunna göra ett konto. Resterande användare har inget konto.
# eftersom en admin har en referens till en nation genom dess id kan jag enkelt koppla rätt uppdateringar till rätt nationer