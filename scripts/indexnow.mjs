// Tells Bing, Naver and other IndexNow search engines about new or changed pages. Run after publishing:
//   node scripts/indexnow.mjs /totlliz/about /totlliz/about/en
// The key is public by design: search engines check it at https://hangul.love/<key>.txt
const key = "cbb808e2cf12a51f3da927f3d855eaaa", host = "hangul.love";
const urlList = process.argv.slice(2).map((p) => new URL(p, `https://${host}`).href);
if (!urlList.length) throw new Error("Give at least one path, such as /totlliz/about");
// Engines that take part pass it on to each other, so one address is enough.
const r = await fetch("https://api.indexnow.org/indexnow", { method: "POST", headers: { "content-type": "application/json; charset=utf-8" }, body: JSON.stringify({ host, key, keyLocation: `https://${host}/${key}.txt`, urlList }) });
console.log(r.status); // 200 or 202: received
