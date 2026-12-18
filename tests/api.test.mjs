import test from "node:test";
import assert from "node:assert/strict";

const BASE_URL = process.env.API_BASE_URL ?? "https://jsonplaceholder.typicode.com";

async function api(path, options = {}) {
  const response = await fetch(`${BASE_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(options.headers ?? {}),
    },
    signal: AbortSignal.timeout(20000),
  });

  const text = await response.text();
  let body = null;

  try {
    body = text ? JSON.parse(text) : null;
  } catch {
    body = text;
  }

  return { response, body };
}

test("GET /posts/1 200 döner ve beklenen alanları içerir", async () => {
  const { response, body } = await api("/posts/1");

  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /application\/json/i);
  assert.equal(body.id, 1);
  assert.equal(body.userId, 1);
  assert.equal(typeof body.title, "string");
  assert.ok(body.title.length > 0, "title boş olmamalı");
  assert.equal(typeof body.body, "string");
  assert.ok(body.body.length > 0, "body boş olmamalı");
});

test("GET /posts 100 kayıt döner ve her kayıt zorunlu alanları taşır", async () => {
  const { response, body } = await api("/posts");

  assert.equal(response.status, 200);
  assert.ok(Array.isArray(body), "yanıt dizi olmalı");
  assert.equal(body.length, 100);
  assert.equal(new Set(body.map((post) => post.id)).size, 100, "id değerleri benzersiz olmalı");

  for (const post of body) {
    assert.equal(typeof post.userId, "number");
    assert.equal(typeof post.id, "number");
    assert.equal(typeof post.title, "string");
    assert.equal(typeof post.body, "string");
  }
});

test("GET /posts?userId=1 yalnızca 1 numaralı kullanıcının 10 gönderisini döner", async () => {
  const { response, body } = await api("/posts?userId=1");

  assert.equal(response.status, 200);
  assert.equal(body.length, 10);
  assert.ok(body.every((post) => post.userId === 1), "tüm gönderiler userId=1 olmalı");
});

test("GET /posts?userId=2 filtresi 2 numaralı kullanıcıya ait kayıtları döner", async () => {
  const { response, body } = await api("/posts?userId=2");

  assert.equal(response.status, 200);
  assert.equal(body.length, 10);
  assert.ok(body.every((post) => post.userId === 2));
});

test("GET /users/1 iletişim, adres ve şirket alanlarını içerir", async () => {
  const { response, body } = await api("/users/1");

  assert.equal(response.status, 200);
  assert.equal(body.id, 1);
  assert.equal(typeof body.name, "string");
  assert.ok(body.name.length > 0);
  assert.match(body.email, /^[^\s@]+@[^\s@]+\.[^\s@]+$/);
  assert.ok(body.company?.name, "company.name bulunmalı");
  assert.ok(body.address?.city, "address.city bulunmalı");
});

test("GET /users 10 benzersiz kullanıcı döner ve e-postalar benzersizdir", async () => {
  const { response, body } = await api("/users");

  assert.equal(response.status, 200);
  assert.equal(body.length, 10);
  assert.equal(new Set(body.map((user) => user.id)).size, 10);
  assert.equal(new Set(body.map((user) => user.email)).size, 10);

  for (const user of body) {
    assert.match(user.email, /^[^\s@]+@[^\s@]+\.[^\s@]+$/);
    assert.equal(typeof user.username, "string");
    assert.ok(user.username.length > 0);
  }
});

test("GET /users?username=Bret kullanıcı adına göre tek kayıt döner", async () => {
  const { response, body } = await api("/users?username=Bret");

  assert.equal(response.status, 200);
  assert.equal(body.length, 1);
  assert.equal(body[0].username, "Bret");
  assert.equal(body[0].email, "Sincere@april.biz");
});

test("GET /comments?postId=1 yalnızca ilgili yorumları döner", async () => {
  const { response, body } = await api("/comments?postId=1");

  assert.equal(response.status, 200);
  assert.equal(body.length, 5);
  assert.ok(body.every((comment) => comment.postId === 1));

  for (const comment of body) {
    assert.match(comment.email, /^[^\s@]+@[^\s@]+\.[^\s@]+$/);
    assert.ok(comment.body.length > 0);
  }
});

test("GET /todos?userId=1 20 görev döner ve completed alanı boolean'dır", async () => {
  const { response, body } = await api("/todos?userId=1");

  assert.equal(response.status, 200);
  assert.equal(body.length, 20);
  assert.ok(body.every((todo) => todo.userId === 1));
  assert.ok(body.every((todo) => typeof todo.completed === "boolean"));
  assert.ok(body.some((todo) => todo.completed === true), "tamamlanmış görev bulunmalı");
  assert.ok(body.some((todo) => todo.completed === false), "tamamlanmamış görev bulunmalı");
});

test("GET /posts/9999 olmayan kayıt için 404 döner", async () => {
  const { response } = await api("/posts/9999");

  assert.equal(response.status, 404);
});

test("GET bilinmeyen uç nokta için 404 döner", async () => {
  const { response } = await api("/olmayan-endpoint");

  assert.equal(response.status, 404);
});

test("POST /posts yeni kayıt oluşturur ve 201 döner", async () => {
  const payload = {
    title: "QA Portfolyo Testi",
    body: "API testi icin ornek kayit",
    userId: 1,
  };

  const { response, body } = await api("/posts", {
    method: "POST",
    body: JSON.stringify(payload),
  });

  assert.equal(response.status, 201);
  assert.equal(body.title, payload.title);
  assert.equal(body.body, payload.body);
  assert.equal(body.userId, payload.userId);
  assert.equal(typeof body.id, "number");
});

test("PUT /posts/1 mevcut kaydı günceller ve 200 döner", async () => {
  const payload = {
    id: 1,
    title: "Guncellenmis Baslik",
    body: "Guncellenmis icerik",
    userId: 1,
  };

  const { response, body } = await api("/posts/1", {
    method: "PUT",
    body: JSON.stringify(payload),
  });

  assert.equal(response.status, 200);
  assert.equal(body.id, 1);
  assert.equal(body.title, payload.title);
  assert.equal(body.body, payload.body);
});

test("PATCH /posts/1 yalnızca title alanını günceller", async () => {
  const { response, body } = await api("/posts/1", {
    method: "PATCH",
    body: JSON.stringify({ title: "Kismi Guncelleme" }),
  });

  assert.equal(response.status, 200);
  assert.equal(body.id, 1);
  assert.equal(body.title, "Kismi Guncelleme");
});

test("DELETE /posts/1 başarılı silme yanıtı döner", async () => {
  const { response } = await api("/posts/1", { method: "DELETE" });

  assert.ok([200, 204].includes(response.status), `beklenmeyen durum kodu: ${response.status}`);
});

test("GET /comments?postId=2 filtresi yalnızca ilgili yorumları döner", async () => {
  const { response, body } = await api("/comments?postId=2");

  assert.equal(response.status, 200);
  assert.equal(body.length, 5);
  assert.ok(body.every((comment) => comment.postId === 2));
});
