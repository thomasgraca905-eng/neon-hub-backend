const express = require('express');
const fetch = require('node-fetch');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors());

const BOT_TOKEN = process.env.BOT_TOKEN; 
const GUILD_ID = "1387251351259447396";
const STAFF_ROLE_ID = "1506670267324436501";

app.post('/api/check-staff', async (req, res) => {
    const { userId } = req.body;
    if (!userId) return res.status(400).json({ error: 'Missing userId' });

    try {
        const response = await fetch(`https://discord.com/api/v10/guilds/${GUILD_ID}/members/${userId}`, {
            headers: {
                Authorization: `Bot ${BOT_TOKEN}`
            }
        });

        if (!response.ok) {
            return res.json({ isStaff: false, error: 'User not in guild or error fetching' });
        }

        const memberData = await response.json();
        const hasRole = memberData.roles && memberData.roles.includes(STAFF_ROLE_ID);

        res.json({ isStaff: hasRole });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Internal server error' });
    }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
