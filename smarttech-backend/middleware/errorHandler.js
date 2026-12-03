export function notFound(req, res) {
  res.status(404).json({ message: "API route not found." });
}

export function errorHandler(error, req, res, next) {
  if (res.headersSent) return next(error);

  if (error?.type === "entity.parse.failed") {
    return res.status(400).json({ message: "Request body must contain valid JSON." });
  }

  if (error?.message === "Origin is not allowed by CORS.") {
    return res.status(403).json({ message: "Request origin is not allowed." });
  }

  if (error?.code === "ER_DUP_ENTRY") {
    return res.status(409).json({ message: "An account with this email already exists." });
  }

  console.error("Unhandled API error", {
    method: req.method,
    path: req.path,
    code: error?.code,
  });
  return res.status(500).json({ message: "The server could not complete the request." });
}
