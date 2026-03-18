import axios from 'axios'

const API_BASE = 'http://localhost:8080'
const tests = [
  { name: '用户登录', method: 'POST', path: '/auth/login', data: {username: 'admin@blog.com', password: 'admin123'} },
  { name: '获取用户列表', method: 'GET', path: '/sys/user/page' },
  { name: '获取文章列表', method: 'GET', path: '/articles/page' },
  { name: '创建文章', method: 'POST', path: '/articles', data: {title: '测试', content: '测试内容', author: 'admin'} },
  { name: '获取首页文章', method: 'GET', path: '/home/articles' }
]

const run = async () => {
  const t = tests[0], start = Date.now()
  
  console.log('\n' + '='.repeat(50))
  console.log(`接口测试 - ${new Date().toLocaleTimeString()}`)
  console.log('='.repeat(50))
  
  for (const item of tests) {
    try {
      const resp = await axios({
        method: item.method.toUpperCase(),
        url: API_BASE + item.path,
        headers: {'Content-Type': 'application/json'},
        data: item.data,
        params: item.params,
        timeout: 5000
      })
      console.log(`\n✓ ${item.name}: HTTP ${resp.status}`)
    } catch (err) {
      const msg = err.response?.data?.message || err.message
      console.log(`\n✗ ${item.name}: ${err.response?.status || 'ERR'} - ${msg || '未知错误'}`)
    }
  }
  
  const t2 = tests[tests.length-1], end = Date.now()
  console.log('\n' + '='.repeat(50))
  console.log(`测试完成！耗时：${end - start}ms`)
  console.log('='.repeat(50))
}

run()
