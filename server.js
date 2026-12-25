const http = require("http");
const fs = require("fs");
const path = require("path");

const port = Number(process.env.PORT || 3000);
const model = process.env.OPENAI_MODEL || "gpt-4.1-mini";

const publicDirectory = path.join(__dirname, "public");
const contentTypes = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8"
};

function sendJson(response, statusCode, body) {
  response.writeHead(statusCode, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store"
  });
  response.end(JSON.stringify(body));
}

async function handleChat(request, response) {
  if (!process.env.OPENAI_API_KEY) {
    sendJson(response, 500, {
      error: "OPENAI_API_KEY is not configured on the server."
    });
    return;
  }

  let rawBody = "";
  request.setEncoding("utf8");
  request.on("data", (chunk) => {
    rawBody += chunk;
  });
  request.on("end", async () => {
    try {
      const body = JSON.parse(rawBody || "{}");
      const messages = Array.isArray(body.messages)
        ? body.messages
            .filter(
              (message) =>
                message &&
                (message.role === "user" || message.role === "assistant") &&
                typeof message.content === "string"
            )
            .slice(-20)
        : [];

      if (messages.length === 0) {
        sendJson(response, 400, { error: "A message is required." });
        return;
      }

      const openAiResponse = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          model,
          messages: [
            {
              role: "system",
              content:
                "You are a helpful assistant for Jay Gaming Experience. Be clear, friendly, and concise."
            },
            ...messages
          ]
        })
      });

      const openAiBody = await openAiResponse.json();
      if (!openAiResponse.ok) {
        sendJson(response, openAiResponse.status, {
          error:
            openAiBody.error?.message ||
            "The ChatGPT request failed."
        });
        return;
      }

      sendJson(response, 200, {
        message:
          openAiBody.choices?.[0]?.message?.content ||
          "I could not generate a response."
      });
    } catch (error) {
      sendJson(response, 500, {
        error: "The chat server encountered an unexpected error."
      });
    }
  });
}

function serveStatic(request, response) {
  const pathname = request.url === "/" ? "/index.html" : new URL(request.url, "http://localhost").pathname;
  const filePath = path.resolve(publicDirectory, `.${pathname}`);

  if (!filePath.startsWith(publicDirectory + path.sep)) {
    response.writeHead(403);
    response.end("Forbidden");
    return;
  }

  fs.readFile(filePath, (error, data) => {
    if (error) {
      response.writeHead(404);
      response.end("Not found");
      return;
    }

    response.writeHead(200, {
      "Content-Type":
        contentTypes[path.extname(filePath)] ||
        "application/octet-stream"
    });
    response.end(data);
  });
}

const server = http.createServer((request, response) => {
  if (request.method === "POST" && request.url === "/api/chat") {
    handleChat(request, response);
    return;
  }

  if (request.method === "GET") {
    serveStatic(request, response);
    return;
  }

  response.writeHead(405);
  response.end("Method not allowed");
});

server.listen(port, () => {
  console.log(`Chat server running at http://localhost:${port}`);
});
