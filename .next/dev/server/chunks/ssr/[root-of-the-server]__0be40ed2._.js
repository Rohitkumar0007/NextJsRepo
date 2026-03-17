module.exports = [
"[externals]/react/jsx-dev-runtime [external] (react/jsx-dev-runtime, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("react/jsx-dev-runtime", () => require("react/jsx-dev-runtime"));

module.exports = mod;
}),
"[project]/pages/index.js [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Home,
    "getStaticProps",
    ()=>getStaticProps
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react/jsx-dev-runtime [external] (react/jsx-dev-runtime, cjs)");
var __TURBOPACK__imported__module__$5b$externals$5d2f40$builder$2e$io$2f$react__$5b$external$5d$__$2840$builder$2e$io$2f$react$2c$__cjs$2c$__$5b$project$5d2f$node_modules$2f40$builder$2e$io$2f$react$29$__ = __turbopack_context__.i("[externals]/@builder.io/react [external] (@builder.io/react, cjs, [project]/node_modules/@builder.io/react)");
;
;
__TURBOPACK__imported__module__$5b$externals$5d2f40$builder$2e$io$2f$react__$5b$external$5d$__$2840$builder$2e$io$2f$react$2c$__cjs$2c$__$5b$project$5d2f$node_modules$2f40$builder$2e$io$2f$react$29$__["builder"].init(("TURBOPACK compile-time value", "126b741fbf3d48cb85ea8bf4782affe8"));
function Home({ content }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("h1", {
                children: "My Figma Design via Builder.io"
            }, void 0, false, {
                fileName: "[project]/pages/index.js",
                lineNumber: 8,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$externals$5d2f40$builder$2e$io$2f$react__$5b$external$5d$__$2840$builder$2e$io$2f$react$2c$__cjs$2c$__$5b$project$5d2f$node_modules$2f40$builder$2e$io$2f$react$29$__["BuilderComponent"], {
                content: content,
                model: "page"
            }, void 0, false, {
                fileName: "[project]/pages/index.js",
                lineNumber: 9,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/pages/index.js",
        lineNumber: 7,
        columnNumber: 5
    }, this);
}
async function getStaticProps() {
    const content = await __TURBOPACK__imported__module__$5b$externals$5d2f40$builder$2e$io$2f$react__$5b$external$5d$__$2840$builder$2e$io$2f$react$2c$__cjs$2c$__$5b$project$5d2f$node_modules$2f40$builder$2e$io$2f$react$29$__["builder"].get('page', {
        url: '/'
    }).promise();
    return {
        props: {
            content: content || null
        },
        revalidate: 5
    };
}
}),
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__0be40ed2._.js.map