// src/controllers/market.controllers.js: funciones a reemplazar o agregar

// POST /usuarios/login: la app envía { correo, clave } y espera { message, usuario }
export const getUsuario = async (req, res) => {
  try {
    const { correo, clave } = req.body;
    const [rows] = await pool.query(
      'SELECT id, nombre, correo FROM usuarios WHERE correo = ? AND clave = ?',
      [correo, clave]
    );
    if (rows.length === 0) {
      return res.status(401).json({ message: 'Correo o contraseña incorrectos' });
    }
    res.json({ message: 'Encontrado', usuario: rows[0] });
  } catch (error) {
    return res.status(500).json({ message: 'Algo salió mal' });
  }
};

// POST /usuarios/registro: endpoint nuevo que usa PantallaRegistro
export const postRegistro = async (req, res) => {
  try {
    const { nombre, correo, clave } = req.body;
    const [existe] = await pool.query('SELECT id FROM usuarios WHERE correo = ?', [correo]);
    if (existe.length > 0) {
      return res.status(409).json({ message: 'Ese correo ya está registrado' });
    }
    const [result] = await pool.query(
      'INSERT INTO usuarios (nombre, correo, clave) VALUES (?, ?, ?)',
      [nombre, correo, clave]
    );
    res.status(201).json({ message: 'Usuario registrado', id: result.insertId });
  } catch (error) {
    return res.status(500).json({ message: 'Algo salió mal' });
  }
};

// GET /productos: la app espera un arreglo (vacío si no hay productos)
export const getProductos = async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM productos');
    res.json(rows);
  } catch (error) {
    return res.status(500).json({ message: 'Algo salió mal' });
  }
};

// GET /productos/:id: la app espera un solo objeto
export const getProductosId = async (req, res) => {
  try {
    const { id } = req.params;
    const [rows] = await pool.query('SELECT * FROM productos WHERE id = ?', [id]);
    if (rows.length === 0) {
      return res.status(404).json({ message: 'Producto no encontrado' });
    }
    res.json(rows[0]);
  } catch (error) {
    return res.status(500).json({ message: 'Algo salió mal' });
  }
};

// PUT /productos/:id: PaginaDetalle envía el producto con nombres en español
export const putProductos = async (req, res) => {
  try {
    const { id } = req.params;
    const { nombre, descripcion, precio_costo, precio_venta, cantidad, fotografia } = req.body;
    const [result] = await pool.query(
      'UPDATE productos SET nombre = ?, descripcion = ?, precio_costo = ?, precio_venta = ?, cantidad = ?, fotografia = ? WHERE id = ?',
      [nombre, descripcion, precio_costo, precio_venta, cantidad, fotografia, id]
    );
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Producto no encontrado' });
    }
    res.json({ message: 'Producto actualizado' });
  } catch (error) {
    return res.status(500).json({ message: 'Algo salió mal' });
  }
};
