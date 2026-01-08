import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { StorageService } from './storage.service';
import { LearningStyle, User } from '../models/models';

const USERS_KEY = 'gv_users';
const CURRENT_KEY = 'gv_current_user';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private currentUserSubject = new BehaviorSubject<User | null>(null);
  currentUser$ = this.currentUserSubject.asObservable();

  constructor(private storage: StorageService) {
    const current = this.storage.getJson<User | null>(CURRENT_KEY, null);
    this.currentUserSubject.next(current);
  }

  get currentUser(): User | null {
    return this.currentUserSubject.value;
  }

  listUsers(): User[] {
    return this.storage.getJson<User[]>(USERS_KEY, []);
  }

  upsertUser(username: string, learningStyle: LearningStyle): User {
    const users = this.listUsers();
    const now = new Date().toISOString();

    const normalized = username.trim();
    if (!normalized) throw new Error('Username is required.');

    const existingIdx = users.findIndex(u => u.username.toLowerCase() === normalized.toLowerCase());
    const user: User = existingIdx >= 0
      ? { ...users[existingIdx], learningStyle }
      : { username: normalized, learningStyle, createdAtIso: now };

    if (existingIdx >= 0) users[existingIdx] = user;
    else users.push(user);

    this.storage.setJson(USERS_KEY, users);
    this.storage.setJson(CURRENT_KEY, user);
    this.currentUserSubject.next(user);
    return user;
  }

  logout(): void {
    this.storage.remove(CURRENT_KEY);
    this.currentUserSubject.next(null);
  }
}
