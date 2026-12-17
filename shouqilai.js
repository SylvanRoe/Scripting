/*

收起来：https://apps.apple.com/app/id1669206548

[rewrite_local]
^https?:\/\/api\.shouqilai\.cn\/m\/receive\/account\/getAccountByToken url script-response-body https://raw.githubusercontent.com/SylvanRoe/Scripting/refs/heads/main/shouqilai.js

[mitm]
hostname = api.shouqilai.cn

*/
var body = JSON.parse($response.body);
if (body && body.data) {
  body.data.avatarUrl = "https://shouqilai.cn/logo.webp";
  body.data.vip = true;
  body.data.foreverVip = true;
  body.data.nickName = "Lee";
}
$done({ body: JSON.stringify(body) });
