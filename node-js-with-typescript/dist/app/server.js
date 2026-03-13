import express from "express";
const app = express();
app.get("/", (req, res) => {
    return res.json({
        message: "hello from typescript server"
    });
});
export default app;
//# sourceMappingURL=server.js.map