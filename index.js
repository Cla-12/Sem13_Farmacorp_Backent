require('dotenv').config({ quiet: true });
const app = require('./src/app');

const puerto = Number(process.env.PORT || 3001);
app.listen(puerto, '0.0.0.0', () => {
    console.log(`Servidor listo en el puerto ${puerto}`);
});
