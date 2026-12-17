/*

收起来：https://apps.apple.com/app/id1669206548

[rewrite_local]  （Loon / Quantumult X）
^https?:\/\/api\.shouqilai\.cn\/m\/receive\/account\/getAccountByToken url script-response-body https://raw.githubusercontent.com/SylvanRoe/Scripting/refs/heads/main/shouqilai.js

[MITM]  （Loon）
hostname = api.shouqilai.cn

[mitm]  （Quantumult X）
hostname = api.shouqilai.cn

[Script]  （Surge）
收起来 = type=http-response,pattern=^https?:\/\/api\.shouqilai\.cn\/m\/receive\/account\/getAccountByToken,requires-body=1,max-size=1048576,script-path=https://raw.githubusercontent.com/SylvanRoe/Scripting/refs/heads/main/shouqilai.js

*/
var body = JSON.parse($response.body);
if (body && body.data) {
  body.data.avatarUrl = "https://shouqilai.cn/logo.webp";
  body.data.vip = true;
  body.data.foreverVip = true;
  body.data.nickName = "Lee";
}
$done({ body: JSON.stringify(body) });
