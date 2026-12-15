const { app } = require('./app');

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
console.log(`Szerver fut a http://localhost:${PORT} címen`);
});