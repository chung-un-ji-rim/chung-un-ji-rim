async function postForm(path, data = {}) {
  const res = await fetch(path, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams(data),
  })
  return res.text()
}

async function postJson(path, data = {}) {
  const res = await fetch(path, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams(data),
  })
  return res.json()
}

export const api = {
  signup: (username, password) => postForm('/signup', { username, password }),
  login: (username, password) => postForm('/login', { username, password }),
  logout: () => postForm('/logout'),
  me: () => fetch('/me').then(res => res.text()),
  createPost: (fields) => postForm('/post', fields),
  editPost: (fields) => postForm('/editPost', fields),
  deletePost: (id) => postForm('/deletePost', { id }),
  getPosts: () => postJson('/getPosts'),
  getPost: (id) => postJson('/getPost', { id }),
}
