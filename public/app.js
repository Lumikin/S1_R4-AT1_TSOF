const resources = {
  veiculos: { label: 'veículo', plural: 'veículos', endpoint: '/veiculos' },
  clientes: { label: 'cliente', plural: 'clientes', endpoint: '/clientes' },
  montadoras: { label: 'montadora', plural: 'montadoras', endpoint: '/montadoras' }
};

const successMessages = {
  veiculos: { created: 'Veículo cadastrado', updated: 'Veículo atualizado', deleted: 'Veículo excluído' },
  clientes: { created: 'Cliente cadastrado', updated: 'Cliente atualizado', deleted: 'Cliente excluído' },
  montadoras: { created: 'Montadora cadastrada', updated: 'Montadora atualizada', deleted: 'Montadora excluída' }
};

const state = { veiculos: [], clientes: [], montadoras: [] };
const notice = document.querySelector('#notice');
let noticeTimer;

function field(record, ...keys) {
  for (const key of keys) {
    if (record?.[key] !== undefined && record[key] !== null) return record[key];
  }
  return '';
}

function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, character => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[character]);
}

function currency(value) {
  const amount = Number(value);
  return Number.isFinite(amount) ? amount.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' }) : '—';
}

function showNotice(message, type = 'success') {
  clearTimeout(noticeTimer);
  notice.textContent = message;
  notice.className = `notice ${type}`;
  notice.hidden = false;
  noticeTimer = setTimeout(() => { notice.hidden = true; }, 6000);
}

async function apiRequest(url, options = {}) {
  const response = await fetch(url, {
    ...options,
    headers: { ...(options.body ? { 'Content-Type': 'application/json' } : {}), ...options.headers }
  });
  const body = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(body.error || body.message || `A API respondeu com status ${response.status}.`);
  }
  return body;
}

function updateCounts() {
  for (const resource of Object.keys(resources)) {
    document.querySelector(`#count-${resource}`).textContent = state[resource].length;
  }
}

function renderVehicles() {
  const rows = state.veiculos.map(vehicle => `
    <tr data-test="row-veiculo" data-test-id="${escapeHtml(field(vehicle, 'Id', 'id'))}">
      <td data-test="cell-veiculo-modelo"><strong data-test="value-veiculo-modelo">${escapeHtml(field(vehicle, 'Modelo', 'modelo'))}</strong><small data-test="value-veiculo-montadora">${escapeHtml(field(vehicle, 'Montadora', 'montadora'))}</small></td>
      <td data-test="cell-veiculo-placa"><strong data-test="value-veiculo-placa">${escapeHtml(field(vehicle, 'Placa', 'placa'))}</strong><small data-test="value-veiculo-ano">${escapeHtml(field(vehicle, 'Ano', 'ano'))}</small></td>
      <td data-test="cell-veiculo-cliente">${escapeHtml(field(vehicle, 'Cliente', 'cliente'))}</td>
      <td data-test="cell-veiculo-valor"><strong data-test="value-veiculo-valor">${currency(field(vehicle, 'Valor', 'valor'))}</strong></td>
      <td data-test="cell-veiculo-acoes"><div class="row-actions" data-test="actions-veiculo"><button class="action-button" type="button" data-edit="veiculos" data-id="${escapeHtml(field(vehicle, 'Id', 'id'))}" data-test="edit-veiculo">Editar</button><button class="action-button delete" type="button" data-delete="veiculos" data-id="${escapeHtml(field(vehicle, 'Id', 'id'))}" data-test="delete-veiculo">Excluir</button></div></td>
    </tr>`).join('');
  document.querySelector('#table-veiculos').innerHTML = rows;
  document.querySelector('#empty-veiculos').hidden = state.veiculos.length > 0;
}

function renderClients() {
  const rows = state.clientes.map(client => {
    const address = [field(client, 'Logradouro', 'logradouro'), field(client, 'Numero', 'numero'),
      field(client, 'Bairro', 'bairro'), field(client, 'Cidade', 'cidade'), field(client, 'UF', 'uf')]
      .filter(Boolean).join(', ');
    return `<tr data-test="row-cliente" data-test-id="${escapeHtml(field(client, 'Id', 'id'))}">
      <td data-test="cell-cliente-nome"><strong data-test="value-cliente-nome">${escapeHtml(field(client, 'Nome', 'nome'))}</strong><small data-test="value-cliente-id">ID ${escapeHtml(field(client, 'Id', 'id'))}</small></td>
      <td data-test="cell-cliente-cpf">${escapeHtml(field(client, 'CPF', 'cpf'))}</td>
      <td data-test="cell-cliente-endereco"><strong data-test="value-cliente-endereco">${escapeHtml(address || 'Endereço não informado')}</strong><small data-test="value-cliente-cep">CEP ${escapeHtml(field(client, 'CEP', 'cep'))}</small></td>
      <td data-test="cell-cliente-acoes"><div class="row-actions" data-test="actions-cliente"><button class="action-button" type="button" data-edit="clientes" data-id="${escapeHtml(field(client, 'Id', 'id'))}" data-test="edit-cliente">Editar</button><button class="action-button delete" type="button" data-delete="clientes" data-id="${escapeHtml(field(client, 'Id', 'id'))}" data-test="delete-cliente">Excluir</button></div></td>
    </tr>`;
  }).join('');
  document.querySelector('#table-clientes').innerHTML = rows;
  document.querySelector('#empty-clientes').hidden = state.clientes.length > 0;
}

function renderMakers() {
  const rows = state.montadoras.map(maker => `<tr data-test="row-montadora" data-test-id="${escapeHtml(field(maker, 'Id', 'id'))}">
    <td data-test="cell-montadora-nome"><strong data-test="value-montadora-nome">${escapeHtml(field(maker, 'Nome', 'nome'))}</strong><small data-test="value-montadora-id">ID ${escapeHtml(field(maker, 'Id', 'id'))}</small></td>
    <td data-test="cell-montadora-pais">${escapeHtml(field(maker, 'Pais', 'pais'))}</td>
    <td data-test="cell-montadora-data-cadastro">${escapeHtml(field(maker, 'DataCad', 'dataCad') || '—')}</td>
    <td data-test="cell-montadora-acoes"><div class="row-actions" data-test="actions-montadora"><button class="action-button" type="button" data-edit="montadoras" data-id="${escapeHtml(field(maker, 'Id', 'id'))}" data-test="edit-montadora">Editar</button><button class="action-button delete" type="button" data-delete="montadoras" data-id="${escapeHtml(field(maker, 'Id', 'id'))}" data-test="delete-montadora">Excluir</button></div></td>
  </tr>`).join('');
  document.querySelector('#table-montadoras').innerHTML = rows;
  document.querySelector('#empty-montadoras').hidden = state.montadoras.length > 0;
}

function updateSelect(select, records, idKeys, labelKeys, placeholder) {
  const currentValue = select.value;
  const resource = select.name === 'idMontadora' ? 'montadora' : 'cliente';
  select.innerHTML = `<option value="" data-test="option-veiculo-${resource}-placeholder">${placeholder}</option>` + records.map(record =>
    `<option value="${escapeHtml(field(record, ...idKeys))}" data-test="option-veiculo-${resource}" data-test-id="${escapeHtml(field(record, ...idKeys))}">${escapeHtml(field(record, ...labelKeys))}</option>`
  ).join('');
  if (records.some(record => String(field(record, ...idKeys)) === currentValue)) select.value = currentValue;
}

function updateVehicleOptions() {
  const vehicleForm = document.querySelector('#form-veiculos');
  updateSelect(vehicleForm.elements.idMontadora, state.montadoras, ['Id', 'id'], ['Nome', 'nome'], 'Selecione uma montadora');
  updateSelect(vehicleForm.elements.idCliente, state.clientes, ['Id', 'id'], ['Nome', 'nome'], 'Selecione um cliente');
}

async function loadResource(resource) {
  const body = await apiRequest(resources[resource].endpoint);
  if (!Array.isArray(body.data)) throw new Error(`A resposta de ${resources[resource].endpoint} não contém uma lista válida.`);
  state[resource] = body.data;
  if (resource === 'veiculos') renderVehicles();
  if (resource === 'clientes') renderClients();
  if (resource === 'montadoras') renderMakers();
  updateCounts();
  updateVehicleOptions();
}

async function loadAll() {
  await Promise.all(Object.keys(resources).map(loadResource));
}

function setSection(resource) {
  document.querySelectorAll('.nav-link').forEach(button => {
    button.classList.toggle('active', button.dataset.section === resource);
  });
  document.querySelectorAll('.content-section').forEach(section => {
    const active = section.id === `section-${resource}`;
    section.hidden = !active;
    section.classList.toggle('active', active);
  });
  const labels = { veiculos: 'Veículos', clientes: 'Clientes', montadoras: 'Montadoras' };
  document.querySelector('#page-title').textContent = labels[resource];
}

function resetForm(resource) {
  const form = document.querySelector(`#form-${resource}`);
  form.reset();
  form.elements.id.value = '';
  document.querySelector(`#form-title-${resource}`).textContent = `Adicionar ${resources[resource].label}`;
  form.querySelector('.button-primary').textContent = `Salvar ${resources[resource].label}`;
  form.querySelector('.cancel-button').hidden = true;
}

function editRecord(resource, id) {
  const record = state[resource].find(item => String(field(item, 'Id', 'id')) === String(id));
  if (!record) {
    showNotice(`Não foi possível encontrar o registro de ${resources[resource].label}. Atualize a lista e tente novamente.`, 'error');
    return;
  }
  const form = document.querySelector(`#form-${resource}`);
  form.elements.id.value = field(record, 'Id', 'id');
  if (resource === 'veiculos') {
    form.elements.idMontadora.value = field(record, 'IdMontadora', 'idMontadora');
    form.elements.idCliente.value = field(record, 'IdCliente', 'idCliente');
    for (const key of ['modelo', 'placa', 'ano', 'cor', 'valor']) {
      form.elements[key].value = field(record, key[0].toUpperCase() + key.slice(1), key);
    }
  } else if (resource === 'clientes') {
    for (const key of ['nome', 'cpf', 'cep', 'numero', 'complemento']) {
      form.elements[key].value = field(record, key[0].toUpperCase() + key.slice(1), key);
    }
  } else {
    form.elements.nome.value = field(record, 'Nome', 'nome');
    form.elements.pais.value = field(record, 'Pais', 'pais');
  }
  document.querySelector(`#form-title-${resource}`).textContent = `Editar ${resources[resource].label}`;
  form.querySelector('.button-primary').textContent = `Atualizar ${resources[resource].label}`;
  form.querySelector('.cancel-button').hidden = false;
  form.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function formPayload(resource, form) {
  const values = Object.fromEntries(new FormData(form).entries());
  delete values.id;
  if (resource === 'veiculos') {
    values.idMontadora = Number(values.idMontadora);
    values.idCliente = Number(values.idCliente);
    values.ano = Number(values.ano);
    values.valor = Number(values.valor);
  }
  return values;
}

async function submitForm(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const resource = form.dataset.resource;
  const id = form.elements.id.value;
  const button = form.querySelector('.button-primary');
  button.disabled = true;
  try {
    const url = id ? `${resources[resource].endpoint}?id=${encodeURIComponent(id)}` : resources[resource].endpoint;
    await apiRequest(url, {
      method: id ? 'PUT' : 'POST',
      body: JSON.stringify(formPayload(resource, form))
    });
    resetForm(resource);
    await loadAll();
    showNotice(`${successMessages[resource][id ? 'updated' : 'created']} com sucesso.`);
  } catch (error) {
    showNotice(error.message, 'error');
  } finally {
    button.disabled = false;
  }
}

async function deleteRecord(resource, id) {
  const label = resources[resource].label;
  if (!window.confirm(`Deseja realmente excluir este ${label}?`)) return;
  try {
    await apiRequest(`${resources[resource].endpoint}/${encodeURIComponent(id)}`, { method: 'DELETE' });
    await loadAll();
    showNotice(`${successMessages[resource].deleted} com sucesso.`);
  } catch (error) {
    showNotice(error.message, 'error');
  }
}

document.querySelectorAll('.nav-link').forEach(button => {
  button.addEventListener('click', () => setSection(button.dataset.section));
});
document.querySelectorAll('form[data-resource]').forEach(form => {
  form.addEventListener('submit', submitForm);
});
document.querySelectorAll('[data-reset]').forEach(button => {
  button.addEventListener('click', () => resetForm(button.dataset.reset));
});
document.querySelectorAll('[data-refresh]').forEach(button => {
  button.addEventListener('click', async () => {
    try {
      await loadAll();
      showNotice('Listas atualizadas.');
    } catch (error) {
      showNotice(error.message, 'error');
    }
  });
});
document.addEventListener('click', event => {
  const editButton = event.target.closest('[data-edit]');
  const deleteButton = event.target.closest('[data-delete]');
  if (editButton) {
    setSection(editButton.dataset.edit);
    editRecord(editButton.dataset.edit, editButton.dataset.id);
  } else if (deleteButton) {
    deleteRecord(deleteButton.dataset.delete, deleteButton.dataset.id);
  }
});

loadAll().catch(error => showNotice(`Não foi possível carregar os dados da API: ${error.message}`, 'error'));
