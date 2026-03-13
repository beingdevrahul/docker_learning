import http from 'http';
import app from './app/server.js';
function init() {
    try {
        const PORT = process.env.PORT ? +process.env.PORT : 8000;
        const server = http.createServer(app);
        server.listen(PORT, () => console.log(`server is running on port ${PORT}`));
    }
    catch (err) {
        console.log("Error starting server", err);
    }
}
init();
//# sourceMappingURL=index.js.map