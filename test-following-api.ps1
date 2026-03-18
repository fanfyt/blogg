# 测试关注列表 API
$token = "eyJhbGciOiJIUzI1NiJ9.eyJ1c2VySWQiOjIsInJvbGUiOjEsImV4cCI6MTc3Mjk0NDQwMH0.4B1xV8Z6y9X2w3nR5tY7uL8mK0pQ3sA6cD9fE2gH1iJ"

Write-Host "测试关注列表分页 API..." -ForegroundColor Green
$response = Invoke-RestMethod -Uri "http://localhost:8080/api/follow/following/page?page=1&size=10" -Method Get -Headers @{
    "Authorization" = "Bearer $token"
    "Content-Type" = "application/json"
}

Write-Host "`n响应结果:" -ForegroundColor Yellow
$response | ConvertTo-Json -Depth 10

Write-Host "`n测试粉丝列表分页 API..." -ForegroundColor Green
$response = Invoke-RestMethod -Uri "http://localhost:8080/api/follow/followers/page?page=1&size=10" -Method Get -Headers @{
    "Authorization" = "Bearer $token"
    "Content-Type" = "application/json"
}

Write-Host "`n响应结果:" -ForegroundColor Yellow
$response | ConvertTo-Json -Depth 10
