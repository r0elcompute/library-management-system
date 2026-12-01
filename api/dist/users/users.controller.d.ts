import type { AuthenticatedUser } from '../auth/jwt.strategy.js';
export declare class UsersController {
    profile(request: {
        user: AuthenticatedUser;
    }): AuthenticatedUser;
}
