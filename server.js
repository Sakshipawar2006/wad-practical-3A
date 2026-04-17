const express = require('express');
const path = require('path');

const app = express();

// serve static files from 'public' folder
app.use(express.static(path.join(__dirname, 'public')));

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
