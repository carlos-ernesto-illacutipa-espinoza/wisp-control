export interface IJwtPayload {
  id: number;
  usuario?: string;
  roles?: string[];
  isActive?: boolean;
  type?: 'access' | 'refresh';
}
