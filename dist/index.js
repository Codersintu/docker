import express from "express";
const app = express();
app.use(express.json());
app.get("/", (req, res) => {
    res.send("hello coder army!");
});
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`server is runing on ${PORT}`);
});
//# sourceMappingURL=index.js.map