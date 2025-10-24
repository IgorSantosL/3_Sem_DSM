interface IDisco {
  _id?: string; 
  título: string;
  artista: string;
  ano: number;
  gênero: string;
  formato: 'Vinil' | 'CD';
  preço: number;
}

document.addEventListener('DOMContentLoaded', () => {
  // Tipagem dos elementos do DOM
  const form = document.getElementById('disco-form') as HTMLFormElement;
  const discoIdInput = document.getElementById('disco-id') as HTMLInputElement;
  const tbody = document.getElementById('discos-tbody') as HTMLTableSectionElement;
  const btnCancelar = document.getElementById('btn-cancelar') as HTMLButtonElement;
  
  // Elementos do formulário (para tipagem mais forte)
  const tituloInput = document.getElementById('título') as HTMLInputElement;
  const artistaInput = document.getElementById('artista') as HTMLInputElement;
  const anoInput = document.getElementById('ano') as HTMLInputElement;
  const generoInput = document.getElementById('gênero') as HTMLInputElement;
  const formatoInput = document.getElementById('formato') as HTMLSelectElement;
  const precoInput = document.getElementById('preço') as HTMLInputElement;

  const API_URL = 'http://localhost:3000/api/discos';

  // Função para buscar e listar todos os discos
  async function fetchDiscos(): Promise<void> {
    try {
      const response = await fetch(API_URL);
      if (!response.ok) throw new Error('Erro ao buscar dados da API');
      
      const discos: IDisco[] = await response.json();
      tbody.innerHTML = ''; 

      discos.forEach(disco => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
          <td>${disco.título}</td>
          <td>${disco.artista}</td>
          <td>${disco.ano}</td>
          <td>${disco.formato}</td>
          <td>R$ ${disco.preço.toFixed(2)}</td>
          <td>
            <button class="action-btn edit-btn" data-id="${disco._id}">Editar</button>
            <button class="action-btn delete-btn" data-id="${disco._id}">Excluir</button>
          </td>
        `;
        tbody.appendChild(tr);
      });
    } catch (error) {
      console.error('Erro ao buscar discos:', error);
    }
  }

  // Função para lidar com o envio do formulário (Criar ou Atualizar)
  async function handleSubmit(e: Event): Promise<void> {
    e.preventDefault();

    
    const discoData: Omit<IDisco, '_id'> = { 
      título: tituloInput.value,
      artista: artistaInput.value,
      ano: parseInt(anoInput.value),
      gênero: generoInput.value,
      formato: formatoInput.value as 'Vinil' | 'CD', 
      preço: parseFloat(precoInput.value),
    };

    const id = discoIdInput.value;
    let method = 'POST';
    let url = API_URL;

    if (id) {
     
      method = 'PUT';
      url = `${API_URL}/${id}`;
    }

    try {
      const response = await fetch(url, {
        method: method,
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(discoData),
      });

      if (!response.ok) {
        throw new Error('Erro ao salvar disco');
      }

      form.reset();
      discoIdInput.value = '';
      btnCancelar.classList.add('hidden');
      await fetchDiscos(); 

    } catch (error) {
      console.error('Erro ao salvar:', error);
    }
  }

  
  async function populateForm(id: string): Promise<void> {
    try {
      const response = await fetch(`${API_URL}/${id}`);
      if (!response.ok) throw new Error('Erro ao buscar disco para edição');

      const disco: IDisco = await response.json();

      discoIdInput.value = disco._id!; 
      tituloInput.value = disco.título;
      artistaInput.value = disco.artista;
      anoInput.value = disco.ano.toString();
      generoInput.value = disco.gênero;
      formatoInput.value = disco.formato;
      precoInput.value = disco.preço.toString();

      btnCancelar.classList.remove('hidden');
      window.scrollTo(0, 0); 
    } catch (error) {
      console.error('Erro ao buscar disco para edição:', error);
    }
  }

  // Função para deletar um disco
  async function deleteDisco(id: string): Promise<void> {
    if (!confirm('Tem certeza que deseja excluir este disco?')) {
      return;
    }

    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE',
      });

      if (!response.ok) {
        throw new Error('Erro ao deletar disco');
      }

      await fetchDiscos(); 
    } catch (error) {
      console.error('Erro ao deletar:', error);
    }
  }

  // Adiciona listener de eventos
  form.addEventListener('submit', handleSubmit);

  tbody.addEventListener('click', (e: MouseEvent) => {
    const target = e.target as HTMLElement; 

    // Verifica se o elemento clicado tem o data-id
    const id = target.dataset.id;
    if (!id) return; 

    if (target.classList.contains('edit-btn')) {
      populateForm(id); 
    }
    if (target.classList.contains('delete-btn')) {
      deleteDisco(id);
    }
  });

  btnCancelar.addEventListener('click', () => {
    form.reset();
    discoIdInput.value = '';
    btnCancelar.classList.add('hidden');
  });

  // Carrega os discos ao iniciar a página
  fetchDiscos();
});