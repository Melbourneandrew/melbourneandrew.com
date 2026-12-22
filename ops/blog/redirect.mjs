export default {
  fetch(request) {
    const { pathname, search } = new URL(request.url);
    const post = pathname.match(/^\/blog\/post\/([a-z0-9-]+)\/?$/);
    if (!post && !["/", "/blog", "/blog/", "/index.html"].includes(pathname)) {
      return new Response("Not found", { status: 404 });
    }

    const destination = new URL("https://melbourneandrew.com/writing/");
    if (post) destination.pathname += post[1] + "/";
    destination.search = search;
    return Response.redirect(destination, 301);
  },
};
