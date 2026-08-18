export function getAllowedOrigins(){
  const fromEnv = process.env.FRONTEND_ORIGINS || '';
  const defaults = ['http://localhost:5173','http://localhost:3000','http://127.0.0.1:5173','https://app.norcon.example'];
  const envList = fromEnv.split(',').map(s => s.trim()).filter(Boolean);
  return envList.length ? envList : defaults;
}

export function setCorsHeaders(req, res){
  const allowed = getAllowedOrigins();
  const origin = req.headers && (req.headers.origin || req.headers.Origin);
  if (origin && allowed.includes(origin)){
    res.setHeader('Access-Control-Allow-Origin', origin);
    // Only set allow-credentials when a specific origin is returned
    res.setHeader('Access-Control-Allow-Credentials', 'true');
  } else {
    // Don't use wildcard when credentials are allowed; set to null for disallowed origins
    res.setHeader('Access-Control-Allow-Origin', 'null');
  }
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

  // Preflight short-circuit. Return true if response was ended.
  if (req.method === 'OPTIONS'){
    res.status(200).end();
    return true;
  }
  return false;
}

// Extract member code from Authorization header or POST body. Do NOT accept query params.
// Returns { memberCode } or { deprecatedQuery } when a query param was used (caller should reject)
export function extractMemberCode(req){
  const auth = req.headers && (req.headers.authorization || req.headers.Authorization || '');
  if (auth && auth.toLowerCase().startsWith('bearer ')){
    return { memberCode: auth.slice(7).trim() };
  }

  // If body already parsed by framework, prefer it
  const body = req.body || {};
  if (body && typeof body === 'object' && body.memberCode) return { memberCode: String(body.memberCode).trim() };

  // If someone passed memberCode in query params, flag as deprecated so caller can reject
  const qp = (req.query && (req.query.memberCode || req.query.membercode || req.query.code));
  if (qp) return { deprecatedQuery: String(qp).trim() };

  return { memberCode: null };
}
