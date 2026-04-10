import express from "express";
import familyRoute from "./routes/familyRoute";
import specieRoute from "./routes/specieRoute";
import regionRoute from "./routes/regionRoute";

const app = express();
app.use(express.json());

app.use("/api/families", familyRoute);
app.use("/api/species", specieRoute);
app.use("/api/regions", regionRoute);

const PORT = process.env.PORT;
app.listen(PORT, () => {
  console.log(`Server started on port : ${PORT}`);
});
