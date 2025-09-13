
const db = new Dexie('AgendaDB');
db.version(1).stores({
  contactos: '++id,nombre,telefono,correo'
});


const formAdd = document.getElementById('formAddContact');
const nameInput = document.getElementById('name');
const phoneInput = document.getElementById('phone');
const emailInput = document.getElementById('email');
const contactsTable = document.getElementById('contactsTable').querySelector('tbody');
const searchInput = document.getElementById('searchInput');


async function mostrarContactos(filtro = '') {
  let contactos = await db.contactos.toArray();
  if (filtro.trim()) {
    const f = filtro.toLowerCase();
    contactos = contactos.filter(c =>
      c.nombre.toLowerCase().includes(f) ||
      c.telefono.toLowerCase().includes(f) ||
      c.correo.toLowerCase().includes(f)
    );
  }
  contactsTable.innerHTML = '';
  contactos.forEach(contacto => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${contacto.nombre}</td>
      <td>${contacto.telefono}</td>
      <td>${contacto.correo}</td>
      <td><button class="btn btn-sm btn-danger" onclick="eliminarContacto(${contacto.id})">Eliminar</button></td>
    `;
    contactsTable.appendChild(tr);
  });
}


formAdd.addEventListener('submit', async e => {
  e.preventDefault();
  const nombre = nameInput.value.trim();
  const telefono = phoneInput.value.trim();
  const correo = emailInput.value.trim();
  if (nombre && telefono && correo) {
    await db.contactos.add({ nombre, telefono, correo });
    nameInput.value = '';
    phoneInput.value = '';
    emailInput.value = '';
    mostrarContactos(searchInput.value);
    bootstrap.Modal.getInstance(document.getElementById('modalAdd')).hide();
  }
});


window.eliminarContacto = async function(id) {
  await db.contactos.delete(id);
  mostrarContactos(searchInput.value);
};


searchInput.addEventListener('input', e => {
  mostrarContactos(e.target.value);
});

mostrarContactos();


if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('sw.js');
  });
}
