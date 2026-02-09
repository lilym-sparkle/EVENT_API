export default function logger(req, res, next) {
  // minimal request logging — morgan is used too; keep this simple for demonstration
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.originalUrl}`);
  next();
}
