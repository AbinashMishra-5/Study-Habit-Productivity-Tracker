const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:4000'

// Helper to get auth token (if you implement login later)
const getAuthToken = () => {
  return localStorage.getItem('token') || ''
}

const getHeaders = () => {
  const headers = {
    'Content-Type': 'application/json'
  }
  const token = getAuthToken()
  if (token) {
    headers['Authorization'] = `Bearer ${token}`
  }
  return headers
}

export async function getTasks() {
  try {
    const res = await fetch(`${API_BASE}/api/tasks`, {
      headers: getHeaders()
    })
    if (!res.ok) throw new Error(`${res.status} ${res.statusText}`)
    return await res.json()
  } catch (err) {
    console.error('getTasks error:', err)
    throw err
  }
}

export async function createTask(payload) {
  try {
    const res = await fetch(`${API_BASE}/api/tasks`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(payload)
    })
    if (!res.ok) throw new Error('Failed to create task')
    return await res.json()
  } catch (err) {
    console.error('createTask error:', err)
    throw err
  }
}

export async function updateTask(id, payload) {
  try {
    const res = await fetch(`${API_BASE}/api/tasks/${id}`, {
      method: 'PUT',
      headers: getHeaders(),
      body: JSON.stringify(payload)
    })
    if (!res.ok) throw new Error('Failed to update task')
    return await res.json()
  } catch (err) {
    console.error('updateTask error:', err)
    throw err
  }
}

export async function deleteTask(id) {
  try {
    const res = await fetch(`${API_BASE}/api/tasks/${id}`, {
      method: 'DELETE',
      headers: getHeaders()
    })
    if (!res.ok) throw new Error('Failed to delete task')
    return await res.json()
  } catch (err) {
    console.error('deleteTask error:', err)
    throw err
  }
}
