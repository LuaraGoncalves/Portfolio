import assert from "node:assert/strict";
import { test } from "node:test";

import { normalizeSiteUrl } from "../lib/site/site-url.ts";

test("mantém um endereço completo", () => {
  assert.equal(normalizeSiteUrl("https://portfolio.vercel.app"), "https://portfolio.vercel.app");
});

test("adiciona https quando falta o protocolo", () => {
  assert.equal(normalizeSiteUrl("portfolio.vercel.app"), "https://portfolio.vercel.app");
});

test("remove espaços e barra no final", () => {
  assert.equal(normalizeSiteUrl("  https://portfolio.vercel.app/  "), "https://portfolio.vercel.app");
});

test("ignora valor vazio ou inválido sem lançar erro", () => {
  assert.equal(normalizeSiteUrl(undefined), null);
  assert.equal(normalizeSiteUrl("   "), null);
  assert.equal(normalizeSiteUrl("não é um site"), null);
  assert.equal(normalizeSiteUrl("https://"), null);
});
