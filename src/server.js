const app = require('./app');

const PORT = process.env.PORT || 8000;


const {loadPlanetsData} = require('./models/planets.model');
async function createServer() {
    await loadPlanetsData();
}

createServer().then(() => {
    app.listen(PORT, '0.0.0.0', () => {
        console.log(`Server is running on port ${PORT}`);
    });
});
