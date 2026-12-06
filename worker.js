export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);

    // ১. API রুট (ভবিষ্যতে ডেটাবেসের কাজ এখানে হবে)
    if (url.pathname.startsWith('/api/')) {
      // আপাতত একটি টেস্ট রেসপন্স
      return new Response(JSON.stringify({ message: "API is working!" }), {
        headers: { "Content-Type": "application/json" },
      });
    }

    // ২. স্ট্যাটিক ফাইল সার্ভ করা (HTML, CSS, JS)
    // যদি কোনো API রিকোয়েস্ট না হয়, তবে normal ফাইল দেখাবে
    return env.ASSETS.fetch(request);
  },
};
