//#region .svelte-kit/adapter-bun/manifest.js
const manifest = (() => {
	function __memo(fn) {
		let value;
		return () => value ??= value = fn();
	}
	return {
		appDir: "_app",
		appPath: "_app",
		assets: new Set(["robots.txt"]),
		mimeTypes: { ".txt": "text/plain" },
		_: {
			client: {
				start: "_app/immutable/entry/start.BZyQFm2w.js",
				app: "_app/immutable/entry/app.wGmxyWI0.js",
				imports: [
					"_app/immutable/entry/start.BZyQFm2w.js",
					"_app/immutable/chunks/B_6c9-Zf.js",
					"_app/immutable/chunks/C8YHlVs8.js",
					"_app/immutable/entry/app.wGmxyWI0.js",
					"_app/immutable/chunks/C8YHlVs8.js",
					"_app/immutable/chunks/Dj6f-nJM.js",
					"_app/immutable/chunks/DEDqjojZ.js"
				],
				stylesheets: [],
				fonts: [],
				uses_env_dynamic_public: false
			},
			nodes: [
				__memo(() => import("./chunks/0-BTqwRw63.js")),
				__memo(() => import("./chunks/1-elzaM91q.js")),
				__memo(() => import("./chunks/2-DaseBP2w.js"))
			],
			remotes: {},
			routes: [{
				id: "/",
				pattern: /^\/$/,
				params: [],
				page: {
					layouts: [0],
					errors: [1],
					leaf: 2
				},
				endpoint: null
			}],
			prerendered_routes: /* @__PURE__ */ new Set([]),
			matchers: async () => {
				return {};
			},
			server_assets: {}
		}
	};
})();
const prerendered = /* @__PURE__ */ new Set([]);
const base = "";
//#endregion
export { base, manifest, prerendered };

//# sourceMappingURL=manifest.js.map