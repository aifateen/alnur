export default {
  async fetch(request) {
    return new Response("Hello from alnur Worker (aifateen)!", {
      headers: { "content-type": "text/plain; charset=utf-8" },
    });
  },
};
