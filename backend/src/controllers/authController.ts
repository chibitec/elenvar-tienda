import { Request, Response } from 'express';
import { issueAdminToken, secureTextEqual, TOKEN_LIFETIME_SECONDS } from '../middleware/adminAuth';

export const login = (req: Request, res: Response) => {
  const configuredUsername = process.env.ADMIN_USERNAME;
  const configuredPassword = process.env.ADMIN_PASSWORD;
  const secret = process.env.JWT_SECRET;

  if (!configuredUsername || !configuredPassword || !secret || secret.length < 32) {
    return res.status(503).json({ error: 'Configura ADMIN_USERNAME, ADMIN_PASSWORD y un JWT_SECRET de al menos 32 caracteres en backend/.env' });
  }

  const { username, password } = req.body ?? {};
  if (typeof username !== 'string' || typeof password !== 'string' ||
      !secureTextEqual(username, configuredUsername) || !secureTextEqual(password, configuredPassword)) {
    return res.status(401).json({ error: 'Usuario o contraseña incorrectos' });
  }

  return res.json({ token: issueAdminToken(configuredUsername), expiresIn: TOKEN_LIFETIME_SECONDS });
};
