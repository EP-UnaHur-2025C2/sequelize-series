const express = require("express");
const seriesRoute = require("./routes/series.route");
const actoresRoute = require("./routes/actores.route");
const { sequelize } = require("./db/models/index");

const app = express();
app.use(express.json());
app.use("/series", seriesRoute);
app.use("/actors", actoresRoute);

app.listen(3000, async (err) => {
  if (err) console.error(err.message);
  else {
    console.log("api iniciada correctamente en puerto 3000");
    //await sequelize.sync({ force: true });
  }
});
