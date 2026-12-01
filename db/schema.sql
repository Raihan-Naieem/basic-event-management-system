-- DROP TABLE IF EXISTS bookings;
-- DROP TABLE IF EXISTS events;
-- DROP TABLE IF EXISTS users;

CREATE TABLE IF NOT EXISTS users (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,

    role VARCHAR(20) NOT NULL DEFAULT 'attendee' CHECK (role IN ('attendee', 'organizer')),

    created_at TIMESTAMP NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMP NOT NULL DEFAULT NOW()
);


CREATE TABLE IF NOT EXISTS events (
    id SERIAL PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT NOT NULL,
    category VARCHAR(255) NOT NULL,
    date TIMESTAMP NOT NULL,
    location TEXT NOT NULL,

    total_seats INTEGER NOT NULL CHECK (total_seats > 0),

    available_seats INTEGER NOT NULL CHECK ( available_seats >= 0 AND available_seats <= total_seats),


    price NUMERIC(10, 2) NOT NULL CHECK (price >= 0),

    organizer_id INTEGER NOT NULL REFERENCES users(id),

    created_at TIMESTAMP NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS bookings (
    id SERIAL PRIMARY KEY,

		-- if events deleted then all bookings related to that event will be deleted
    event_id INTEGER NOT NULL REFERENCES events(id) ON DELETE CASCADE,

    attendee_id INTEGER NOT NULL REFERENCES users(id),

    tickets_booked INTEGER NOT NULL CHECK (tickets_booked > 0),
    total_price NUMERIC(10, 2) NOT NULL CHECK (total_price >= 0),
    status VARCHAR(20) NOT NULL DEFAULT 'confirmed' CHECK (status IN ('confirmed', 'cancelled')),

    created_at TIMESTAMP NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMP NOT NULL DEFAULT NOW()
);


-- auto update updated at at UPDATE 

CREATE OR REPLACE FUNCTION set_updated_at()
RETURNS TRIGGER AS $$
BEGIN
	NEW.updated_at = NOW();
	RETURN NEW;
END
$$ LANGUAGE plpgsql;


DROP TRIGGER IF EXISTS set_updated_at_trigger_for_users ON users;
DROP TRIGGER IF EXISTS set_updated_at_trigger_for_events ON events;
DROP TRIGGER IF EXISTS set_updated_at_trigger_for_bookings ON bookings;

CREATE TRIGGER set_updated_at_trigger_for_users
BEFORE UPDATE ON users
FOR EACH ROW
EXECUTE FUNCTION set_updated_at();

CREATE TRIGGER set_updated_at_trigger_for_events
BEFORE UPDATE ON events
FOR EACH ROW
EXECUTE FUNCTION set_updated_at();

CREATE TRIGGER set_updated_at_trigger_for_bookings
BEFORE UPDATE ON bookings
FOR EACH ROW
EXECUTE FUNCTION set_updated_at();









