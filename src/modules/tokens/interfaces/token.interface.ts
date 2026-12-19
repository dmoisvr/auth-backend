import { AuthorizationToken } from 'src/common/enums/authorization-token.enum.js';

//Interactuar con otros servicios y poder generar tokens
export interface CreateTokenInterface {
    userId: string;
    type: AuthorizationToken;
    ttl?: number;
}

// Para crear el token directamente en Redis
export interface PayloadTokenInterface {
    userId: string;
    type: AuthorizationToken;
    token: string;
}

// Para revocar tokens antes de que expiren
export interface RevokeTokenInterface {
    userId: string;
    type: AuthorizationToken;
}

export interface TokenResponseInterface {
    token: string;
}
