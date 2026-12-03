const API_URL = 'http://localhost:3000/api/v1/filmes'

export const api = {
  listar: async (termo = '') => {
    const url = termo ? `${API_URL}?q=${encodeURIComponent(termo)}` : API_URL
    const res = await fetch(url)
    if (!res.ok) throw new Error('Falha ao carregar a lista de filmes.')
    const json = await res.json()
    // Desembrulha o envelope { data: [...] } da API
    return json.data || json
  },

  criar: async (filme) => {
    const res = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(filme)
    })
    if (!res.ok) throw new Error('Falha ao cadastrar o filme.')
    const json = await res.json()
    return json.data || json
  },

  atualizar: async (id, filme) => {
    const res = await fetch(`${API_URL}/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(filme)
    })
    if (!res.ok) throw new Error('Falha ao atualizar o filme.')
    const json = await res.json()
    return json.data || json
  },

  excluir: async (id) => {
    const res = await fetch(`${API_URL}/${id}`, {
      method: 'DELETE'
    })
    if (!res.ok) throw new Error('Falha ao excluir o filme.')
    return res.json()
  }
}