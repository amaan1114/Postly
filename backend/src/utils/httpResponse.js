export const httpResponse = (req, res, status, data, message) => {
  console.log("HTTP request:", {
    method: req.method,
    url: req.originalUrl,
  });

  return res.status(status).json({ status, data, message });
};

export default httpResponse;