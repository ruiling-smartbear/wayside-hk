// Interpretive drawings, not navigation instructions.
function plate(name,note,art){
 return ['街牌',name,'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 290" font-family="Arial,PingFang HK,sans-serif" font-weight="bold">'+art+'</svg>',[note],'https://www.td.gov.hk/en/road_safety/road_users_code/index.html']
}
const signboards=[
plate('彌敦道 · 街名牌','在香港找門牌，先看街牌兩端的小數字。它們標出這一段街道的門牌範圍。這張畫用示例號碼重現讀法。','<rect x="22" y="42" width="596" height="206" rx="16" fill="#faf9ef" stroke="#223335" stroke-width="9"/><g fill="#182728" text-anchor="middle"><text x="320" y="129" font-size="72">Nathan Road</text><text x="320" y="218" font-size="78">彌 敦 道</text><text x="88" y="210" font-size="36">1</text><text x="551" y="210" font-size="36">19</text></g>'),
plate('北大嶼山公路 · 機場方向','香港的快速公路常用綠底白字。飛機圖案讓旅客不用讀完整行地名，也能找到去機場的方向。這裏把道路資訊簡化成一個方向。','<rect x="15" y="12" width="610" height="266" rx="12" fill="#08684b"/><rect x="23" y="20" width="594" height="250" rx="8" fill="none" stroke="white" stroke-width="5"/><g fill="white"><path d="M90 220V105L58 138L40 120L104 54L168 120L150 138L118 105V220Z"/><text x="200" y="126" font-size="78">機場</text><text x="200" y="216" font-size="75">Airport</text><path transform="translate(525 115) rotate(32)" d="M-6 -42 Q0 -58 6 -42 L9 -12 L50 13V21L8 7L5 37L18 47V52L0 48L-18 52V47L-5 37L-8 7L-50 21V13L-9 -12Z"/></g>'),
plate('望右 · 過路處','香港車輛靠左行駛。過路處會按來車方向髹上「望右」或「望左」。站在安全島上，再看一次腳下的字，下一段車流的方向可能變了。','<rect x="8" y="22" width="624" height="246" rx="4" fill="#494b46"/><g fill="#fffce9" text-anchor="middle"><text x="236" y="136" font-size="94">望 右</text><text x="233" y="209" font-size="56">LOOK RIGHT</text><path d="M437 127H522V80L605 145L522 210V163H437Z"/></g>'),
plate('巴士站 · 黃色路面字','從上層第一排往下看，巴士站的黃字特別長。把字沿行車方向拉長，司機從斜角看過去就容易讀得多。','<rect width="640" height="290" fill="#444644"/><g fill="#efbe41" font-size="76" text-anchor="middle"><text x="320" y="123">巴 士 站</text><text x="320" y="221">BUS STOP</text><path d="M15 12H625V21H15ZM15 269H625V278H15Z"/></g>')]
collection.splice(9,0,...signboards)
collection.unshift(['石頭','石頭 · Hold Dear',null,['找找起點 START 和終點 TOP。岩點邊緣的白痕，是手上鎂粉留下的印記。進畫室可以移動岩點、加路線標記，也可以放入自己的攀岩照片。']])
// Station studies use the same scale and lettering for comparison.
for (const [name,local,line,colour,story] of [
 ['東京 · 銀座','銀座　Ginza','G 09','#e78b12','銀座綫、丸之內綫和日比谷綫都經過銀座。同一個站，在不同路綫上有不同編號。G 09 是銀座綫的編號。'],
 ['巴黎 · 巴士底','Bastille','1','#eac21e','巴黎地鐵 1 號綫在這裏露出地面。列車過聖馬丁運河時，可以從車窗看見阿森納港。'],
 ['倫敦 · 貝克街','Baker Street','B','#ae7148','貝克街是 1863 年首批倫敦地下鐵車站之一。今天有五條路綫在此交會，棕色代表貝克盧綫。'],
 ['紐約 · 市政府','Brooklyn Bridge','6','#148352','6 號車在布魯克林大橋–市政府站結束南行載客行程，再經舊市政府站的迴圈折返。'],
 ['新加坡 · 濱海灣','Marina Bay','NS 27','#ce4032','從南北綫轉到環綫或湯申–東海岸綫，站名不變，字母和編號卻會變。NS 27 是這裏的南北綫站號。'],
 ['首爾 · 弘大入口','홍대입구','239','#329456','首爾地鐵 2 號綫以綠色標示。在弘大入口站還能轉乘機場鐵路，接着前往仁川機場。']
]){
 const row=plate(name,story+' 此圖為統一版式的站名習作。','<rect x="4" y="16" width="632" height="258" rx="10" fill="#f1efe3" stroke="#303f44" stroke-width="4"/><path fill="'+colour+'" d="M6 47H634V77H6Z"/><circle cx="106" cy="166" r="65" fill="'+colour+'"/><text x="106" y="176" font-size="29" text-anchor="middle">'+line+'</text><text x="393" y="183" text-anchor="middle" font-size="47" fill="#203235">'+local+'</text>')
 row[0]='世界地鐵';row[4]=null;collection.push(row)
}
