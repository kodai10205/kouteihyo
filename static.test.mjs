import test from "node:test";import assert from "node:assert/strict";import fs from "node:fs";
const html=fs.readFileSync(new URL("../index.html",import.meta.url),"utf8");
const js=html.split("<script>\n")[1].split("</script>")[0];
test("画面のプログラムに文法エラーがない",()=>{new Function(js)});
test("claude.ai専用の部品が残っていない",()=>assert.doesNotMatch(js,/claude\.use|supabase|sessionStorage/));
test("パスワードや秘密情報が書かれていない",()=>{const cfg=fs.readFileSync(new URL("../config.js",import.meta.url),"utf8");assert.doesNotMatch(html+cfg,/0474639597|service_account|private_key/)});
test("firestore.rules は未ログインを許可しない",()=>{const r=fs.readFileSync(new URL("../firestore.rules",import.meta.url),"utf8");assert.match(r,/request\.auth != null/);assert.doesNotMatch(r,/if true/)});
