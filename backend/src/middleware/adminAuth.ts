import { createHash, createHmac, timingSafeEqual } from 'node:crypto';
import { NextFunction, Request, Response } from 'express';

const TOKEN_LIFETIME_SECONDS = 60 * 60;
const TOKEN_HEADER = Buffer.from(JSON.stringify({ alg: 'HS256', typ: 'JWT' })).toString('base64url');

export function secureTextEqual(left: string, right: string): boolean {
  const leftHash = createHash('sha256').update(left).digest();
  const rightHash = createHash('sha256').update(right).digest();
  return timingSafeEqual(leftHash, rightHash);
}

export function issueAdminToken(username: string): string {
  const secret = process.env.JWT_SECRET;
  if (!secret || secret.length < 32) throw new Error('JWT_SECRET debe contener al menos 32 caracteres');

  const issuedAt = Math.floor(Date.now() / 1000);
  const payload = Buffer.from(JSON.stringify({
    sub: username,
    iat: issuedAt,
    exp: issuedAt + TOKEN_LIFETIME_SECONDS,
  })).toString('base64url');
  const unsignedToken = `${TOKEN_HEADER}.${payload}`;
  const signature = createHmac('sha256', secret).update(unsignedToken).digest('base64url');
  return `${unsignedToken}.${signature}`;
}

export function requireAdmin(req: Request, res: Response, next: NextFunction): void {
  const secret = process.env.JWT_SECRET;
  const expectedUsername = process.env.ADMIN_USERNAME;
  const authorization = req.header('Authorization') ?? '';
  const token = authorization.startsWith('Bearer ') ? authorization.slice(7).trim() : '';
  const parts = token.split('.');

  if (!secret || secret.length < 32 || !expectedUsername || parts.length !== 3) {
    res.status(401).json({ error: 'Se requiere una sesión administrativa válida' });
    return;
  }

  try {
    const unsignedToken = `${parts[0]}.${parts[1]}`;
    const expectedSignature = createHmac('sha256', secret).update(unsignedToken).digest();
    const receivedSignature = Buffer.from(parts[2], 'base64url');
    if (receivedSignature.length !== expectedSignature.length || !timingSafeEqual(receivedSignature, expectedSignature)) {
      res.status(401).json({ error: 'La sesión administrativa no es válida' });
      return;
    }

    const header = JSON.parse(Buffer.from(parts[0], 'base64url').toString('utf8'));
    const payload = JSON.parse(Buffer.from(parts[1], 'base64url').toString('utf8')) as {
      sub?: string;
      exp?: number;
      iat?: number;
    };
    const now = Math.floor(Date.now() / 1000);
    if (header.alg !== 'HS256' || payload.sub !== expectedUsername ||
        typeof payload.exp !== 'number' || payload.exp <= now ||
        typeof payload.iat !== 'number' || payload.iat > now) {
      res.status(401).json({ error: 'La sesión administrativa expiró o no es válida' });
      return;
    }
    next();
  } catch {
    res.status(401).json({ error: 'La sesión administrativa no es válida' });
  }
}

export { TOKEN_LIFETIME_SECONDS };
