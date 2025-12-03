const express = require("express");
const cowsay = require("cowsay");
require("dotenv").config();

const app = express();
app.use(express.json());

// Configurar puerto con valor por defecto
const port = process.env.PORT || 3000;

// Rutas
app.use("/users", require("./routes/user.routes"));
app.use("/tattoos", require("./routes/tattoo.routes"));
app.use("/bookings", require("./routes/booking.routes"));

app.get('/', (req, res) => {
  res.send('✅ Backend funcionando correctamente');
});

app.listen(port, () => {
      console.log(`Servidor funcionando en puerto ${port}`);
      console.log(
        cowsay.say({
          text: `Tattoo App funcionando en http://localhost:3000`,
          f: "owl",
        })
      );
    });
