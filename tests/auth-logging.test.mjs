import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import vm from "node:vm";
import ts from "typescript";

const marker = "private-fixture@example.test";
const compile = (file) => ts.transpileModule(readFileSync(new URL(file, import.meta.url), "utf8"), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2017, esModuleInterop: true },
}).outputText;
const routeSource = compile("../app/api/auth/[...nextauth]/route.ts");
const loggerSource = compile("../libs/logServerError.ts");

function fixture({ dbError, nextAuthError, users } = {}) {
    const logs = [];
    const calls = [];
    const context = vm.createContext({
        Response,
        process: { env: {} },
        console: { error: (...args) => logs.push(args), warn: (...args) => logs.push(args) },
    });
    const run = (source, dependencies) => {
        const exports = {};
        const require = (name) => {
            assert.ok(Object.hasOwn(dependencies, name), `Unexpected import: ${name}`);
            return dependencies[name];
        };
        vm.runInContext(`(function (exports, require) {${source}\n})`, context)(exports, require);
        return exports;
    };
    const route = run(routeSource, {
        "next-auth": (options) => async (request) => {
            calls.push(request);
            if (nextAuthError) throw nextAuthError;
            options.logger.error("OAUTH_CALLBACK_ERROR", { email: marker, error: new Error(marker) });
            return new Response();
        },
        "next-auth/providers/google": () => ({}),
        "next-auth/providers/github": () => ({}),
        "next-auth/providers/credentials": (options) => ({ id: "credentials", ...options }),
        "@/libs/authValidation": { normalizeEmail: (value) => value, isValidEmail: () => true },
        "@/libs/mongodb": async () => {
            if (dbError) throw dbError;
            return {
                db: () => ({
                    collection(name) {
                        assert.equal(name, "users");
                        assert.ok(users, "Unexpected user collection access");
                        return users;
                    },
                }),
            };
        },
        "@/libs/logServerError": run(loggerSource, { "server-only": {} }),
        bcrypt: {},
    });

    const post = (action, data) => route.POST(new Request(`http://localhost/api/auth/${action}`, {
        method: "POST", body: JSON.stringify(data),
    }), { params: Promise.resolve({ nextauth: action.split("/") }) });
    return { route, logs, calls, post };
}

test("the auth route ignores forwarded client logs and retains only NextAuth's server error code", async () => {
    const f = fixture();
    assert.equal((await f.post("_log", { level: "error", code: marker, message: marker })).status, 200);
    assert.deepEqual(f.calls, []);
    assert.deepEqual(f.logs, []);

    assert.equal(f.route.authOptions.debug, false);
    assert.equal((await f.post("callback/google", {})).status, 200);
    assert.deepEqual(f.logs, [["NextAuth error", "OAUTH_CALLBACK_ERROR"]]);
});

test("auth failures omit raw exceptions from logs, responses and credential error redirects", async () => {
    const dbError = Object.assign(new Error(marker), { name: "MongoNetworkError", code: marker });
    const f = fixture({ dbError, nextAuthError: new SyntaxError(marker) });
    const provider = f.route.authOptions.providers.find(({ id }) => id === "credentials");
    await assert.rejects(provider.authorize({ email: marker, password: "fixture" }), { message: "Unable to sign in" });

    const response = await f.post("callback/credentials", { email: marker });
    assert.equal(response.status, 500);
    assert.deepEqual(await response.json(), { error: "Internal server error" });
    assert.equal(JSON.stringify(f.logs), JSON.stringify([
        ["Verify sign-in credentials failed", { errorType: "MongoNetworkError" }],
        ["Handle NextAuth request failed", { errorType: "SyntaxError" }],
    ]));
});

test("new Google and GitHub accounts are stored without the provider image URL", async () => {
    for (const provider of ["google", "github"]) {
        const inserted = [];
        const users = {
            findOne: async (filter, options) => {
                assert.equal(filter.email, marker);
                assert.deepEqual(Object.keys(options.projection).sort(), ["_id", "email"]);
                return null;
            },
            insertOne: async (account) => {
                inserted.push(account);
                return { insertedId: "stockfolio-user" };
            },
        };
        const { route } = fixture({ users });
        const user = { id: "provider-user", email: marker, name: "Fixture Account", image: "https://example.test/avatar" };
        const allowed = await route.authOptions.callbacks.signIn({ user, account: { provider } });

        assert.equal(allowed, true);
        assert.equal(user.id, "stockfolio-user");
        assert.equal(inserted.length, 1);
        assert.equal(inserted[0].name, user.name);
        assert.equal(inserted[0].email, user.email);
        assert.equal(Object.hasOwn(inserted[0], "image"), false);
    }
});

test("JWT and session callbacks omit the OAuth image on sign-in and renewal", async () => {
    const callbacks = fixture().route.authOptions.callbacks;
    const account = { id: "stockfolio-user", email: marker, name: "Fixture Account" };
    const image = "https://example.test/avatar";

    for (const user of [{ ...account, image }, undefined]) {
        const token = await callbacks.jwt({ token: { ...account, picture: image }, user });
        assert.deepEqual(token, account);
    }

    const session = await callbacks.session({
        session: { user: { ...account, image }, expires: "2027-01-15T00:00:00.000Z" },
        token: { ...account, picture: image },
    });
    assert.deepEqual(JSON.parse(JSON.stringify(session)), {
        user: account,
        expires: "2027-01-15T00:00:00.000Z",
    });
});
