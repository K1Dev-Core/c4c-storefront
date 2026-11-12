import { handleRequest } from "../server.mjs";

export default async function handler(request, response) {
  try {
    await handleRequest(request, response);
  } catch (error) {
    console.error("Request handler failed:", error);
    if (response.headersSent) {
      response.end();
      return;
    }
    response.writeHead(500, { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" });
    response.end(JSON.stringify({ error: "เกิดข้อผิดพลาดระหว่างประมวลผลคำขอ" }));
  }
}
