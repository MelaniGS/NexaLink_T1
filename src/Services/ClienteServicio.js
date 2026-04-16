import { Cliente } from '../Entity/Cliente';

class ClienteServicio {
  constructor() {
    this.clientes = [
      new Cliente(1, 'Juan', 'Pérez', 'juan@email.com', '123456789', 'Calle Falsa 123'),
      new Cliente(2, 'María', 'García', 'maria@email.com', '987654321', 'Avenida Siempre Viva 742'),
      new Cliente(3, 'Carlos', 'López', 'carlos@email.com', '555444333', 'Paseo de la Reforma 50')
    ];
  }

  listarClientes() {
    return this.clientes;
  }

  agregarCliente(nombre, apellido, email, telefono, direccion) {
    const nuevoId = this.clientes.length > 0 ? Math.max(...this.clientes.map(c => c.id)) + 1 : 1;
    const nuevoCliente = new Cliente(nuevoId, nombre, apellido, email, telefono, direccion);
    this.clientes.push(nuevoCliente);
    return nuevoCliente;
  }

  eliminarCliente(id) {
    this.clientes = this.clientes.filter(c => c.id !== id);
  }

  buscarClientePorNombre(query) {
    return this.clientes.filter(c => 
      c.nombre.toLowerCase().includes(query.toLowerCase()) || 
      c.apellido.toLowerCase().includes(query.toLowerCase())
    );
  }
}

export const clienteServicio = new ClienteServicio();
