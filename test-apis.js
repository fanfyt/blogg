import axios from 'axios'

// API 基础配置
const BASE_URL = process.env.API_BASE_URL || 'http://localhost:3000'

const headers = {
  'Content-Type': 'application/json',
  Accept: 'application/json'
}

// 测试工具函数
async function testRequest(method, url, data = null, params = null) {
  console.log(`\n=== 方法：${method.toUpperCase()} | 路径：${url} ===`)
  console.log(`完整 URL: ${BASE_URL}${url}`)
  
  try {
    const config = {
      method,
      url: url,
      headers,
      baseURL: BASE_URL
    }
    
    if (data) config.data = data
    if (params) config.params = params
    
    const response = await axios(config)
    console.log(`状态码：${response.status}`)
    console.log(`响应数据：`, JSON.stringify(response.data, null, 2))
    return response.data
  } catch (error) {
    console.log(`错误：${error.message}`)
    console.log(`状态码：${error.response?.status || 'N/A'}`)
    if (error.response?.data) {
      console.log(`错误消息：`, error.response.data.message || error.response.data)
    }
    return null
  }
}

// 用户认证接口测试
const authTest = async () => {
  console.log('\n============================================')
  console.log('用户认证接口测试')
  console.log('============================================')
  
  // 1. 注册新用户
  console.log('\n--- 1. 用户注册 ---')
  const registerRes = await testRequest(
    'POST',
    '/auth/register',
    {
      username: 'testuser',
      password: 'testpass123',
      email: 'test@example.com'
    }
  )
  console.log('注册结果:', registerRes ? '成功' : '失败')
  
  // 2. 用户登录
  console.log('\n--- 2. 用户登录 ---')
  const loginRes = await testRequest(
    'POST',
    '/auth/login',
    {
      username: 'testuser',
      password: 'testpass123'
    }
  )
  console.log('登录结果:', loginRes ? '成功' : '失败')
  
  if (loginRes?.token) {
    console.log('获取到 token:', loginRes.token)
  }
}

// 文章接口测试
const articleTest = async (token) => {
  console.log('\n============================================')
  console.log('文章接口测试')
  console.log('============================================')
  
  // 3. 获取所有文章
  console.log('\n--- 3. 获取文章列表 ---')
  const articlesRes = await testRequest('GET', '/articles')
  console.log('文章列表数量:', Array.isArray(articlesRes) ? articlesRes.length : 'N/A')
  
  // 4. 获取单篇文章
  console.log('\n--- 4. 获取单篇文章 ---')
  await testRequest('GET', '/articles/1')
  
  // 5. 创建文章
  console.log('\n--- 5. 创建文章 ---')
  const createArticle = {
    title: '测试文章',
    content: '这是一篇测试文章',
    author: 'testuser'
  }
  await testRequest('POST', '/articles', createArticle)
  console.log('创建结果：成功')
  
  // 6. 更新文章
  console.log('\n--- 6. 更新文章 ---')
  const updateArticle = {
    title: '更新后的测试文章',
    content: '这是更新后的内容',
    author: 'testuser'
  }
  await testRequest('PUT', '/articles/1', updateArticle)
  console.log('更新结果：成功')
  
  // 7. 删除文章
  console.log('\n--- 7. 删除文章 ---')
  await testRequest('DELETE', '/articles/1')
  console.log('删除结果：成功')
}

// 首页接口测试
const homeTest = async () => {
  console.log('\n============================================')
  console.log('首页接口测试')
  console.log('============================================')
  
  // 8. 获取首页文章
  console.log('\n--- 8. 获取首页文章 ---')
  const homeArticles = await testRequest('GET', '/home/articles')
  console.log('首页文章数量:', Array.isArray(homeArticles) ? homeArticles.length : 'N/A')
  
  // 9. 获取热门标签
  console.log('\n--- 9. 获取热门标签 ---')
  const hotTags = await testRequest('GET', '/home/tags/hot')
  console.log('热门标签数量:', Array.isArray(hotTags) ? hotTags.length : 'N/A')
}

// 评论接口测试
const commentTest = async () => {
  console.log('\n============================================')
  console.log('评论接口测试')
  console.log('============================================')
  
  // 10. 创建评论
  console.log('\n--- 10. 创建评论 ---')
  const createComment = {
    articleId: '1',
    uid: 'testuser',
    content: '这是一条测试评论',
    parentId: null
  }
  await testRequest('POST', '/comments', createComment)
  console.log('评论结果：成功')
  
  // 11. 获取评论列表
  console.log('\n--- 11. 获取评论列表 ---')
  await testRequest('GET', '/comments', { page: 1 })
}

// 通知接口测试
const notificationTest = async () => {
  console.log('\n============================================')
  console.log('通知接口测试')
  console.log('============================================')
  
  // 12. 获取通知列表
  console.log('\n--- 12. 获取通知列表 ---')
  await testRequest('GET', '/notifications', { page: 1 })
  
  // 13. 清除消息
  console.log('\n--- 13. 清除消息 ---')
  await testRequest('DELETE', '/notifications/clear')
}

// 搜索接口测试
const searchTest = async () => {
  console.log('\n============================================')
  console.log('搜索接口测试')
  console.log('============================================')
  
  // 14. 搜索文章
  console.log('\n--- 14. 搜索文章 ---')
  await testRequest('GET', '/search', { keyword: 'test', page: 1 })
}

// 主测试函数
const runAllTests = async () => {
  console.log('\n' + '='.repeat(60))
  console.log(''.padEnd(60, '博客 API 接口测试'))
  console.log(''.padEnd(60, '开始时间：', new Date().toLocaleString()))
  console.log('='.repeat(60))
  
  // 运行所有测试
  const startTime = Date.now()
  
  try {
    await authTest()
    await articleTest()
    await homeTest()
    await commentTest()
    await notificationTest()
    await searchTest()
    
    const endTime = Date.now()
    const duration = endTime - startTime
    
    console.log('\n' + '='.repeat(60))
    console.log(''.padEnd(60, '测试完成'))
    console.log(''.padEnd(60, '耗时:', `${duration}ms`))
    console.log(''.padEnd(60, '结束时间：', new Date().toLocaleString()))
    console.log('='.repeat(60))
  } catch (error) {
    console.error('\n测试出错:', error)
    console.error(error.stack)
  }
}

// 运行测试
runAllTests()
