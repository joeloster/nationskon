# Nationskön

Nationskön shows you, in real time, how long the queues are at the student nations in Lund. See which pubs, clubs and lunches are open tonight, how busy they are and whether there are tables free, all on one map.

Link to site: https://nationskön.se/ [currently down]

<p><img src="frontend/public/images/user-list.png" width="44%" alt="List view">&nbsp;&nbsp;&nbsp;&nbsp;<img src="frontend/public/images/user-map.png" width="44%" alt="Map view"></p>

# Checking the queues

- Browse all 13 nations on a map or in a list
- See which events are active right now (pub, club or lunch)
- See the current queue length, whether it's one in - one out, and if there are tables available
- Standing in the queue? Send a report of how busy it is and help everyone else

# Updating the queues

- Each nation logs in with its own admin account
- Create events (pub, club or lunch) with name and opening hours
- Activate the event when doors open
- Update queue length, one in - one out, table availability and comment as the night goes on

<p><img src="frontend/public/images/admin-dash.png" width="90%" alt="Admin dashboard"></p>

# Tech stack

Deployed on a DigitalOcean VPS with nginx.

Backend (Node)

- express server
- better-sqlite3 database
- JWT authentication in httpOnly cookies with bcrypt hashed passwords
- Resend integration for sending out new weekly passwords to the nations
- Rate limiting on public endpoints and user reports
- helmet for security headers

Frontend (React)

- React
- Tailwind CSS for styling
- Leaflet for the map
- MUI and framer-motion for components and animations
- Vite for fast builds
