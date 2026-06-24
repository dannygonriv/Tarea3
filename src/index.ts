interface User {
  id: number;
  nombre: string;
  email: string;
  role: string;
  status: string;
}

// usuarios de prueba
const users: User[] = [
  {
    id: 1,
    nombre: "Juan Perez",
    email: "juan.perez@iteso.mx",
    role: "admin",
    status: "active"
  },
  {
    id: 2,
    nombre: "Ana Sofia Lopez",
    email: "ana.sofia@iteso.mx",
    role: "alumno",
    status: "active"
  },
  {
    id: 3,
    nombre: "Carlos Ramirez",
    email: "carlos.ramirez@iteso.mx",
    role: "profesor",
    status: "inactive"
  },
  {
    id: 4,
    nombre: "Mariana Ruiz",
    email: "mariana.ruiz@iteso.mx",
    role: "alumno",
    status: "active"
  },
  {
    id: 5,
    nombre: "Luis Hernandez",
    email: "luis.hernandez@iteso.mx",
    role: "admin",
    status: "inactive"
  },
  {
    id: 6,
    nombre: "Daniela Sanchez",
    email: "daniela.sanchez@iteso.mx",
    role: "alumno",
    status: "active"
  },
  {
    id: 7,
    nombre: "Roberto Garcia",
    email: "roberto.garcia@iteso.mx",
    role: "profesor",
    status: "active"
  },
  {
    id: 8,
    nombre: "Sofia Martinez",
    email: "sofia.martinez@iteso.mx",
    role: "alumno",
    status: "inactive"
  },
  {
    id: 9,
    nombre: "Miguel Angel Torres",
    email: "miguel.torres@iteso.mx",
    role: "coordinador",
    status: "active"
  },
  {
    id: 10,
    nombre: "Fernanda Castro",
    email: "fernanda.castro@iteso.mx",
    role: "alumno",
    status: "active"
  }
];

function findUserById(id: number): User | undefined {
  return users.find((user) => user.id === id);
}

function findUsersByName(nombre: string): User[] {
  const busqueda: string = nombre.toLowerCase();

  return users.filter((user) =>
    user.nombre.toLowerCase().includes(busqueda)
  );
}

function findUsersByEmail(email: string): User[] {
  const busqueda: string = email.toLowerCase();

  return users.filter((user) =>
    user.email.toLowerCase().includes(busqueda)
  );
}

function findUsersByRole(role: string): User[] {
  const rolBuscado: string = role.toLowerCase();

  return users.filter((user) => user.role.toLowerCase() === rolBuscado);
}

function findUsersByStatus(status: string): User[] {
  const statusBuscado: string = status.toLowerCase();

  return users.filter((user) => user.status.toLowerCase() === statusBuscado);
}

// ejemplos para probar la tarea
console.log("Buscar usuario por ID 1:");
console.log(findUserById(1));

console.log('\nBuscar usuarios por nombre "ana"');
console.log(findUsersByName("ana"));

console.log('\nBuscar usuarios por email "iteso.mx"');
console.log(findUsersByEmail("iteso.mx"));

console.log('\nBuscar usuarios por role "alumno"');
console.log(findUsersByRole("alumno"));

console.log('\nBuscar usuarios por status "active"');
console.log(findUsersByStatus("active"));
