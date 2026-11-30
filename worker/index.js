// The old name's domains (archy47.com, www.*) send every path to archelon.sh, and
// www.archelon.sh to the bare domain; everything else is the static site in dist/.
const HOME = "archelon.sh";

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.hostname !== HOME && url.hostname !== "localhost" && url.hostname !== "127.0.0.1") {
      url.hostname = HOME;
      url.protocol = "https:";
      url.port = "";
      return Response.redirect(url.toString(), 301);
    }
    return env.ASSETS.fetch(request);
  },
};
