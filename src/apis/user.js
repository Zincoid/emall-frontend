import axios from 'axios'

export async function getUser(token) {
  const { data } = await axios.get('/api/user/getUser', { headers: { token } })
  if (data.code !== 200 || !data.data?.user) throw new Error(data.message || '无法获取用户信息')
  return data.data.user
}

export async function login(credentials) {
  const { data } = await axios.post('/api/user/login', credentials)
  if (data.code !== 200 || !data.data?.token) throw new Error(data.message || '登录失败')
  return data.data
}

export async function register(account) {
  const { data } = await axios.post('/api/user/register', account)
  if (data.code !== 200) throw new Error(data.message || '注册失败')
}
