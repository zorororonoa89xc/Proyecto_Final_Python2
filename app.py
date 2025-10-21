from flask import Flask, jsonify, request, render_template
from flask_sqlalchemy import SQLAlchemy
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

# Configuración base de datos SQLite
app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///negocio.db'
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False

db = SQLAlchemy(app)

# ======================================
# MODELOS
# ======================================

class Cliente(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    id_nit = db.Column(db.String(50), unique=True, nullable=False)
    nombre = db.Column(db.String(100), nullable=False)
    correo = db.Column(db.String(100), nullable=False)
    telefono = db.Column(db.String(20), nullable=False)

class Proveedor(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    id_nit = db.Column(db.String(50), unique=True, nullable=False)
    nombre = db.Column(db.String(100), nullable=False)
    correo = db.Column(db.String(100), nullable=False)
    telefono = db.Column(db.String(20), nullable=False)

# Crear tablas si no existen
with app.app_context():
    db.create_all()


# ======================================
# RUTAS FRONTEND
# ======================================

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/clientes')
def clientes_page():
    return render_template('clientes.html')

@app.route('/proveedores')
def proveedores_page():
    return render_template('proveedores.html')


# ======================================
# CRUD CLIENTES
# ======================================

@app.route('/api/clientes', methods=['POST'])
def crear_cliente():
    data = request.json
    nuevo_cliente = Cliente(
        id_nit=data['id_nit'],
        nombre=data['nombre'],
        correo=data['correo'],
        telefono=data['telefono']
    )
    db.session.add(nuevo_cliente)
    db.session.commit()
    return jsonify({"message": "Cliente agregado con éxito"})

@app.route('/api/clientes', methods=['GET'])
def obtener_clientes():
    clientes = Cliente.query.all()
    return jsonify([
        {
            "id_nit": c.id_nit,
            "nombre": c.nombre,
            "correo": c.correo,
            "telefono": c.telefono
        } for c in clientes
    ])

@app.route('/api/clientes/<string:id_nit>', methods=['GET'])
def obtener_cliente(id_nit):
    cliente = Cliente.query.filter_by(id_nit=id_nit).first()
    if cliente:
        return jsonify({
            "id_nit": cliente.id_nit,
            "nombre": cliente.nombre,
            "correo": cliente.correo,
            "telefono": cliente.telefono
        })
    return jsonify({"message": "Cliente no encontrado"}), 404

@app.route('/api/clientes/<string:id_nit>', methods=['PUT'])
def actualizar_cliente(id_nit):
    data = request.json
    cliente = Cliente.query.filter_by(id_nit=id_nit).first()
    if cliente:
        cliente.nombre = data['nombre']
        cliente.correo = data['correo']
        cliente.telefono = data['telefono']
        db.session.commit()
        return jsonify({"message": "Cliente actualizado"})
    return jsonify({"message": "Cliente no encontrado"}), 404

@app.route('/api/clientes/<string:id_nit>', methods=['DELETE'])
def eliminar_cliente(id_nit):
    cliente = Cliente.query.filter_by(id_nit=id_nit).first()
    if cliente:
        db.session.delete(cliente)
        db.session.commit()
        return jsonify({"message": "Cliente eliminado"})
    return jsonify({"message": "Cliente no encontrado"}), 404


# ======================================
# CRUD PROVEEDORES
# ======================================

@app.route('/api/proveedores', methods=['POST'])
def crear_proveedor():
    data = request.json
    nuevo_proveedor = Proveedor(
        id_nit=data['id_nit'],
        nombre=data['nombre'],
        correo=data['correo'],
        telefono=data['telefono']
    )
    db.session.add(nuevo_proveedor)
    db.session.commit()
    return jsonify({"message": "Proveedor agregado con éxito"})

@app.route('/api/proveedores', methods=['GET'])
def obtener_proveedores():
    proveedores = Proveedor.query.all()
    return jsonify([
        {
            "id_nit": p.id_nit,
            "nombre": p.nombre,
            "correo": p.correo,
            "telefono": p.telefono
        } for p in proveedores
    ])

@app.route('/api/proveedores/<string:id_nit>', methods=['GET'])
def obtener_proveedor(id_nit):
    proveedor = Proveedor.query.filter_by(id_nit=id_nit).first()
    if proveedor:
        return jsonify({
            "id_nit": proveedor.id_nit,
            "nombre": proveedor.nombre,
            "correo": proveedor.correo,
            "telefono": proveedor.telefono
        })
    return jsonify({"message": "Proveedor no encontrado"}), 404

@app.route('/api/proveedores/<string:id_nit>', methods=['PUT'])
def actualizar_proveedor(id_nit):
    data = request.json
    proveedor = Proveedor.query.filter_by(id_nit=id_nit).first()
    if proveedor:
        proveedor.nombre = data['nombre']
        proveedor.correo = data['correo']
        proveedor.telefono = data['telefono']
        db.session.commit()
        return jsonify({"message": "Proveedor actualizado"})
    return jsonify({"message": "Proveedor no encontrado"}), 404

@app.route('/api/proveedores/<string:id_nit>', methods=['DELETE'])
def eliminar_proveedor(id_nit):
    proveedor = Proveedor.query.filter_by(id_nit=id_nit).first()
    if proveedor:
        db.session.delete(proveedor)
        db.session.commit()
        return jsonify({"message": "Proveedor eliminado"})
    return jsonify({"message": "Proveedor no encontrado"}), 404


if __name__ == '__main__':
    app.run(debug=True)