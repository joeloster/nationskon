rm -rf $PWD/db.db
touch $PWD/db.db
sqlite3 $PWD/db.db "

    CREATE TABLE nations (
        id TEXT PRIMARY KEY,
        name TEXT NOT NULL,
        ref TEXT NOT NULL,
        pub TEXT NOT NULL,
        club TEXT NOT NULL,
        pub_open_hours TEXT NOT NULL,
        club_open_hours TEXT NOT NULL,
        address TEXT NOT NULL,
        lat REAL NOT NULL,
        long REAL NOT NULL,
        logo_url TEXT NOT NULL,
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

    CREATE TABLE nation_type (
        nation_id TEXT PRIMARY KEY,
        type TEXT NOT NULL,
        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (nation_id) REFERENCES nations(id)
    );

    INSERT INTO nations (id, name, ref, pub, club, pub_open_hours, club_open_hours, address, lat, long, logo_url) VALUES ('ec8c9fbc-b2d3-407c-a39d-8f17ddbd6ff1', 'Lunds Nation', 'lundsnation', 'Pub Åströms', 'Penthouse', '', '', 'Agardhsgatan 1,22351,Lund', 55.703495, 13.199800, '/lunds_nation.png');
    INSERT INTO nations (id, name, ref, pub, club, pub_open_hours, club_open_hours, address, lat, long, logo_url) VALUES ('8b2337c8-8b2c-45fc-b58b-057242a882cc', 'Blekingska Nationen', 'blekingskanationen', '', '', '', '', 'Ole Römers väg 14d,22363,Lund', 55.712805, 13.213409, '/blekingska_nationen.png');
    INSERT INTO nations (id, name, ref, pub, club, pub_open_hours, club_open_hours, address, lat, long, logo_url) VALUES ('e1b2b03b-f8ee-4392-a833-30c6c086a97b', 'Göteborgs Nation', 'göteborgsnation', '', '', '', '', 'Kajplats 15 Ö:a Mårtensgatan,22361,Lund', 55.701384, 13.199818, '/göteborgs_nation.png');
    INSERT INTO nations (id, name, ref, pub, club, pub_open_hours, club_open_hours, address, lat, long, logo_url) VALUES ('eaba11d9-9a3c-4bbb-be16-119eda491741', 'Hallands Nation', 'hallandsnation', '', '', '', '', 'Thomanders väg 1,22465,Lund', 55.705405, 13.211135, '/hallands_nation.png');
    INSERT INTO nations (id, name, ref, pub, club, pub_open_hours, club_open_hours, address, lat, long, logo_url) VALUES ('da796ae6-282d-4376-8c7c-52f222586484', 'Helsingkrona Nation', 'helsingkronanation', '', '', '', '', 'Tornavägen 3c,22364,Lund', 55.709639, 13.207805, '/helsingkronas_nation.png');
    INSERT INTO nations (id, name, ref, pub, club, pub_open_hours, club_open_hours, address, lat, long, logo_url) VALUES ('c4b71078-06d3-44e7-83fc-7cfa7b104e94', 'Kalmar Nation', 'kalmarnation', '', '', '', '', 'Biskopsgatan 12,22362,Lund', 55.706487, 13.198370, '/kalmar_nation.png');
    INSERT INTO nations (id, name, ref, pub, club, pub_open_hours, club_open_hours, address, lat, long, logo_url) VALUES ('1ef212a2-497b-4a5e-8a33-dc4a54a0be90', 'Kristianstads Nation', 'kristianstadsnation', '', '', '', '', 'Tornavägen 7,22364,Lund', 55.708953, 13.207285, '/kristianstads_nation.png');
    INSERT INTO nations (id, name, ref, pub, club, pub_open_hours, club_open_hours, address, lat, long, logo_url) VALUES ('80c017d4-48bc-4a2d-a860-c26561bb9eaa', 'Sydskånska Nationen', 'sydskånskanationen', '', '', '', '', 'Tornavägen 5,22364,Lund', 55.709319, 13.206935, '/sydskånska_nationen.png');
    INSERT INTO nations (id, name, ref, pub, club, pub_open_hours, club_open_hours, address, lat, long, logo_url) VALUES ('3f2e5f25-d35e-4b0d-9fc8-5901b427e9c4', 'Malmö Nation', 'malmönation', '', '', '', '', 'Östra Vallgatan 51,22361,Lund', 55.704706, 13.199810, '/malmö_nation.png');
    INSERT INTO nations (id, name, ref, pub, club, pub_open_hours, club_open_hours, address, lat, long, logo_url) VALUES ('246edce4-5a05-4aa7-91b3-14867ae61e6b', 'Smålands Nation', 'smålandsnation', '', '', '', '', 'Kastanjegatan 7,22359,Lund', 55.697874, 13.198537, '/smålands_nation.png');
    INSERT INTO nations (id, name, ref, pub, club, pub_open_hours, club_open_hours, address, lat, long, logo_url) VALUES ('8de87773-a502-4ff7-96e9-efddd06c6f5d', 'Västgöta Nation', 'västgötanation', '', '', '', '', 'Tornavägen 17-19,22364,Lund', 55.705209, 13.210433, '/västgöta_nation.png');
    INSERT INTO nations (id, name, ref, pub, club, pub_open_hours, club_open_hours, address, lat, long, logo_url) VALUES ('337eac8d-1300-4876-8825-41c48c59502b', 'Wermlands Nation', 'wermlandsnation', '', '', '', '', 'Stora Tvärgatan 13,22353,Lund', 55.699414, 13.193838, '/wermlands_nation.png');
    INSERT INTO nations (id, name, ref, pub, club, pub_open_hours, club_open_hours, address, lat, long, logo_url) VALUES ('a1bbc384-4f05-40a3-ac88-29805a40d7c4', 'Östgöta Nation', 'östgötanation', '', '', '', '', 'Adelgatan 4,22350,Lund', 55.704543, 13.198001, '/östgöta_nation.png');
    
    CREATE INDEX idx_queue_club_range ON queue_updates(nation_id, updated_at DESC);
"

# när jag skapar admins måste de refrereras till rätt nation, detta får dom välja efter inloggning.
# admins skapas i samarbete med mig. Vem som helst ska inte kunna göra ett konto. Resterande användare har inget konto.
# eftersom en admin har en referens till en nation genom dess id kan jag enkelt koppla rätt uppdateringar till rätt nationer