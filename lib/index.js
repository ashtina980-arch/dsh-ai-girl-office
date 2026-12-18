import { readFile } from "node:fs/promises";
//#region ../shared/skin-assets.ts
/** Public, immutable artwork only. Paths come from the shipped allowlist, never from disk traversal. */
function installSkinAssets(ctx, id, directory, files) {
	const prefix = `/skin-assets/${id}`;
	const allowed = new Set(files);
	ctx.inject(["webServer"], (webCtx) => {
		const server = webCtx.get("webServer");
		webCtx.effect(() => server.register({
			kind: "prefix",
			path: prefix,
			handler: async (req, res) => {
				if (req.method !== "GET" && req.method !== "HEAD") {
					res.writeHead(405, { Allow: "GET, HEAD" }).end();
					return;
				}
				const pathname = new URL(req.url ?? "/", "http://localhost").pathname;
				const file = pathname.slice(prefix.length + 1);
				if (!pathname.startsWith(`${prefix}/`) || !allowed.has(file) || !/^[a-f0-9]{64}\.(png|webp)$/.test(file)) {
					res.writeHead(404).end();
					return;
				}
				let bytes;
				try {
					bytes = await readFile(new URL(file, directory));
				} catch (error) {
					if (error.code !== "ENOENT") throw error;
					res.writeHead(404).end();
					return;
				}
				const etag = `"${file.split(".")[0]}"`;
				const headers = {
					"Content-Type": file.endsWith(".webp") ? "image/webp" : "image/png",
					"Cache-Control": "public, max-age=31536000, immutable",
					"X-Content-Type-Options": "nosniff",
					ETag: etag
				};
				if (req.headers["if-none-match"]?.split(",").some((value) => value.trim().replace(/^W\//, "") === etag || value.trim() === "*")) {
					res.writeHead(304, headers).end();
					return;
				}
				res.writeHead(200, {
					...headers,
					"Content-Length": bytes.length
				});
				res.end(req.method === "HEAD" ? void 0 : bytes);
			}
		}), `${id}: packaged artwork`);
	});
}
//#endregion
//#region assets/runtime/manifest.json
var manifest_default = [
	"e8f830132250e6676ca5edcac712fb0aa87e73e5df9c317f05dd1aef6b2b87b4.png",
	"520c7f6707e2b9335cdb2b2338e7f18094eac0847b356a0ca381d8d583429922.png",
	"2bbb9962f6edf7d4bf06c282699015c51f09e56e5205f2b2c6a49130f9c95bb9.png",
	"c7febd66b85867c641286729bfe5c7a4c0a990b2f792261acf8636665ea7313f.png",
	"35d4ed5d4fa9247fe7cb267f8d5e34367f86431e60c29c9df1ce2b37453a75ae.png",
	"405917afdb68d725624bbf7e4f1619a35fc4004039b7d553c5528ca5f65308d3.webp",
	"56cc221c182b34b954a20c4b91ce16edde84f926572927b7296258c832da30f8.png",
	"98cf9484ee96018b1ddc6d61f30945ce973158002fe31a2be0790e44c6718515.webp",
	"fd20daafab0361d53e25f529bd2b7f9d6039858f1e8cd5618b9c152c2c595e19.png",
	"c8902121d2f567960ee69b41308fb773deda94a1bc7fa7047859db220f2de9d2.png",
	"6f138f996212f991b58eeec2847472b0f157a559cc6f0cb65d074f5106bc42c0.png",
	"6fe8989ccc7c6d6ec539a7c12463ce938928086e2d3c99bbc11b4492d80cdba7.png",
	"44df77252c395f1fd64eecc270edd9086c7c97beded20bb193d5f79c81fdb406.png",
	"8efadd9112780f370520fcf12265945e50c7f3a271a4d9b5d750200c669d68a2.png",
	"2f9e28aa72b477447a9f227c95fc0a9fd7d8e283cea814e674e7f51a67641ba2.png",
	"ebec7d97191e196024806126bcd5275c17c2c3cffbe6a9814cdb929dab4447d0.png",
	"b6f8d77388b809ecccfa54d4abdfe64cee182e08f465f3b84ee9c711c7b87923.png",
	"472e209d18e1e89294f8e6cdfd25616b46b748a74b391d03dbb5068f4c0367d0.webp",
	"f5f7be46db5d0cf864dda098dbbd857a40726928c81fa29ddd44285e3834708c.webp",
	"722cd70d042572e28ec6fc04c3a4b0bda95f410c473c4080cad4df0b07a33b4f.png",
	"307417c20548c6ac78cf8281b3937916c06274815ca9e41ea7704bdfbea376a1.png",
	"2803ae879394a08fd2d7c1505db13e07aaa3b2d9a3d6afac5012a014c93c0307.webp",
	"10b85b9aab7da20f1498fae1994ea578ce752a486bb47756eb98319271ce3694.webp",
	"5b9635b8b56ebe595e6c86d3eea918934b862e63ac163aa6884781c568d6d543.webp",
	"0ad27212579d4ad402743e56940e7eef7e3f52872391052472215bb11ceeeae5.webp"
];
//#endregion
//#region src/index.ts
/** Serve only this package's immutable presentation assets while the skin is enabled. */
function apply(ctx) {
	installSkinAssets(ctx, "ai-girl-office", new URL("../assets/runtime/", import.meta.url), manifest_default);
}
//#endregion
export { apply };
