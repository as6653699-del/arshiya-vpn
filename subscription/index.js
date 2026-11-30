export default {
  async fetch(request, env) {
    return new Response(
      "Subscription API is not configured yet.",
      {
        status: 503,
        headers: {
          "Content-Type": "text/plain; charset=utf-8"
        }
      }
    );
  }
};
