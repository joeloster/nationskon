DROP TABLE IF EXISTS nations;
DROP TABLE IF EXISTS admins;
DROP TABLE IF EXISTS queue_updates;
DROP TABLE IF EXISTS nation_status;
DROP TABLE IF EXISTS nation_types;
DROP TABLE IF EXISTS active_event_comments;
DROP TABLE IF EXISTS table_availability;
DROP TABLE IF EXISTS user_reports;

CREATE TABLE nations (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    address TEXT NOT NULL,
    lat REAL NOT NULL,
    long REAL NOT NULL,
    logo_url TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE admins (
    id TEXT PRIMARY KEY,
    email TEXT NOT NULL,
    username TEXT NOT NULL UNIQUE,
    password_hash TEXT NOT NULL,
    nation_id TEXT NOT NULL,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (nation_id) REFERENCES nations(id) ON DELETE CASCADE
);

CREATE TABLE queue_updates (
    id TEXT PRIMARY KEY,
    nation_id TEXT NOT NULL,
    nation_type_id TEXT NOT NULL,
    queue_range TEXT NOT NULL,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (nation_id) REFERENCES nations(id) ON DELETE CASCADE,
    FOREIGN KEY (nation_type_id) REFERENCES nation_types(id) ON DELETE CASCADE
);

CREATE TABLE nation_status (
    id TEXT PRIMARY KEY,
    nation_id TEXT NOT NULL,
    nation_type_id TEXT NOT NULL,
    one_in_one_out BOOLEAN DEFAULT 0,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    UNIQUE (nation_id, nation_type_id),
    FOREIGN KEY (nation_id) REFERENCES nations(id) ON DELETE CASCADE,
    FOREIGN KEY (nation_type_id) REFERENCES nation_types(id) ON DELETE CASCADE
);

CREATE TABLE active_event_comments (
    id TEXT PRIMARY KEY,
    nation_id TEXT NOT NULL,
    nation_type_id TEXT NOT NULL,
    comment TEXT NOT NULL,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(nation_id, nation_type_id),
    FOREIGN KEY (nation_id) REFERENCES nations(id) ON DELETE CASCADE,
    FOREIGN KEY (nation_type_id) REFERENCES nation_types(id) ON DELETE CASCADE
);

CREATE TABLE table_availability (
    id TEXT PRIMARY KEY,
    nation_id TEXT NOT NULL,
    nation_type_id TEXT NOT NULL,
    availability TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (nation_id) REFERENCES nations(id) ON DELETE CASCADE,
    FOREIGN KEY (nation_type_id) REFERENCES nation_types(id) ON DELETE CASCADE
);

CREATE TABLE nation_types (
    id TEXT PRIMARY KEY,
    nation_id TEXT NOT NULL,
    type TEXT NOT NULL,
    name TEXT NOT NULL,
    open_hours TEXT NOT NULL,
    active BOOLEAN DEFAULT 0,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (nation_id) REFERENCES nations(id) ON DELETE CASCADE,
    UNIQUE (nation_id, name)
);

CREATE TABLE user_reports (
    id TEXT PRIMARY KEY,
    nation_id TEXT NOT NULL,
    nation_type_id NOT NULL,
    value INTEGER NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (nation_id) REFERENCES nations(id),
    FOREIGN KEY (nation_type_id) REFERENCES nation_types(id)
);

INSERT INTO admins (id, email, username, password_hash, nation_id) VALUES ('78b9c6d1-651a-483f-97ef-eff320534a3c', 'joeloster@example.com', 'dev', 'REDACTED_BCRYPT_HASH', 'ec8c9fbc-b2d3-407c-a39d-8f17ddbd6ff1');

INSERT INTO nations (id, name, address, lat, long, logo_url) VALUES ('ec8c9fbc-b2d3-407c-a39d-8f17ddbd6ff1', 'Lunds Nation', 'Agardhsgatan 1 Lund', 55.703495, 13.199800, '/lunds_nation.png');
INSERT INTO nations (id, name, address, lat, long, logo_url) VALUES ('8b2337c8-8b2c-45fc-b58b-057242a882cc', 'Blekingska Nationen', 'Ole Römers väg 14d Lund', 55.712805, 13.213409, '/blekingska_nationen.png');
INSERT INTO nations (id, name, address, lat, long, logo_url) VALUES ('e1b2b03b-f8ee-4392-a833-30c6c086a97b', 'Göteborgs Nation', 'Kajplats 15 Lund', 55.701384, 13.199818, '/goteborgs_nation.png');
INSERT INTO nations (id, name, address, lat, long, logo_url) VALUES ('eaba11d9-9a3c-4bbb-be16-119eda491741', 'Hallands Nation', 'Thomanders väg 1 Lund', 55.705405, 13.211135, '/hallands_nation.png');
INSERT INTO nations (id, name, address, lat, long, logo_url) VALUES ('da796ae6-282d-4376-8c7c-52f222586484', 'Helsingkrona Nation', 'Tornavägen 3c Lund', 55.709639, 13.207805, '/helsingkronas_nation.png');
INSERT INTO nations (id, name, address, lat, long, logo_url) VALUES ('c4b71078-06d3-44e7-83fc-7cfa7b104e94', 'Kalmar Nation', 'Biskopsgatan 12 Lund', 55.706487, 13.198370, '/kalmar_nation.png');
INSERT INTO nations (id, name, address, lat, long, logo_url) VALUES ('1ef212a2-497b-4a5e-8a33-dc4a54a0be90', 'Kristianstads Nation', 'Tornavägen 7 Lund', 55.708953, 13.207285, '/kristianstads_nation.png');
INSERT INTO nations (id, name, address, lat, long, logo_url) VALUES ('80c017d4-48bc-4a2d-a860-c26561bb9eaa', 'Sydskånska Nationen', 'Tornavägen 5 Lund', 55.709319, 13.206935, '/sydskanska_nationen.png');
INSERT INTO nations (id, name, address, lat, long, logo_url) VALUES ('3f2e5f25-d35e-4b0d-9fc8-5901b427e9c4', 'Malmö Nation', 'Östra Vallgatan 51 Lund', 55.704706, 13.199810, '/malmo_nation.png');
INSERT INTO nations (id, name, address, lat, long, logo_url) VALUES ('246edce4-5a05-4aa7-91b3-14867ae61e6b', 'Smålands Nation', 'Kastanjegatan 7 Lund', 55.697874, 13.198537, '/smalands_nation.png');
INSERT INTO nations (id, name, address, lat, long, logo_url) VALUES ('8de87773-a502-4ff7-96e9-efddd06c6f5d', 'Västgöta Nation', 'Tornavägen 17-19 Lund', 55.705209, 13.210433, '/vastgota_nation.png');
INSERT INTO nations (id, name, address, lat, long, logo_url) VALUES ('337eac8d-1300-4876-8825-41c48c59502b', 'Wermlands Nation', 'Stora Tvärgatan 13 Lund', 55.699414, 13.193838, '/wermlands_nation.png');
INSERT INTO nations (id, name, address, lat, long, logo_url) VALUES ('a1bbc384-4f05-40a3-ac88-29805a40d7c4', 'Östgöta Nation', 'Adelgatan 4 Lund', 55.704543, 13.198001, '/ostgota_nation.png');