import express from "express";

const app = express();

app.get("/", (req, res) => {
  res.json({
    message: "CI/CD demo app is running",
  });
});

app.get("/health", (req, res) => {
  res.json({
    status: "ok",
  });
});
app.get("/home", (req, res) => {
  res.json({
    message: "Welcome to the Home page",
  });
});

const PORT = process.env.PORT || 3000;

if (process.env.NODE_ENV !== "test") {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}

export default app;
