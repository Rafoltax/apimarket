// src/routes/market.routes.js: agregar el import y la ruta de registro
import {
  // ...imports existentes
  postRegistro,
} from '../controllers/market.controllers.js';

router.post('/usuarios/login', getUsuario);
router.post('/usuarios/registro', postRegistro);
