import type { ApiResponse } from '../types';

/**
 * URL base de la API, configurable con la variable de entorno VITE_API_URL.
 * Si no se define, se usa el mismo equipo que sirve la página en el puerto 4000.
 * Así, al abrir la app desde otra PC con http://TU-IP:5173, la API se busca en http://TU-IP:4000.
 */
export const API_URL = (import.meta.env.VITE_API_URL as string | undefined) || `${window.location.protocol}//${window.location.hostname}:4000/api`;

const TOKEN_KEY = 'eduquest_token';

export const tokenStorage = {
  get: () => localStorage.getItem(TOKEN_KEY),
  set: (token: string) => localStorage.setItem(TOKEN_KEY, token),
  clear: () => localStorage.removeItem(TOKEN_KEY),
};

/** Error de la API con código HTTP y errores por campo (si existen). */
export class ApiError extends Error {
  status: number;
  errors?: Record<string, string>;

  constructor(message: string, status: number, errors?: Record<string, string>) {
    super(message);
    this.status = status;
    this.errors = errors;
  }
}

interface RequestOptions {
  method?: 'GET' | 'POST' | 'PUT' | 'DELETE';
  body?: unknown;
}

/**
 * Función central para consumir el backend con Fetch API.
 * Agrega el token de sesión, convierte la respuesta a JSON y lanza ApiError si algo falla.
 */
export async function apiRequest<T>(path: string, { method = 'GET', body }: RequestOptions = {}): Promise<ApiResponse<T>> {
  const headers: Record<string, string> = { Accept: 'application/json' };
  const token = tokenStorage.get();
  if (token) headers.Authorization = `Bearer ${token}`;
  if (body !== undefined) headers['Content-Type'] = 'application/json';

  let response: Response;
  try {
    response = await fetch(`${API_URL}${path}`, {
      method,
      headers,
      body: body !== undefined ? JSON.stringify(body) : undefined,
    });
  } catch {
    throw new ApiError('No se pudo conectar con el servidor. ¿Está encendido el backend?', 0);
  }

  let json: ApiResponse<T>;
  try {
    json = (await response.json()) as ApiResponse<T>;
  } catch {
    throw new ApiError('El servidor devolvió una respuesta no válida.', response.status);
  }

  if (!response.ok || !json.success) {
    // Sesión vencida: avisamos a la app para que cierre la sesión local.
    if (response.status === 401 && token) {
      window.dispatchEvent(new Event('eduquest:unauthorized'));
    }
    throw new ApiError(json.message || 'Ocurrió un error inesperado.', response.status, json.errors);
  }
  return json;
}

/** Convierte cualquier error en un mensaje legible para el usuario. */
export const getErrorMessage = (error: unknown) =>
  error instanceof Error ? error.message : 'Ocurrió un error inesperado.';
