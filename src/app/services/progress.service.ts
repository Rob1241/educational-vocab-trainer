import { Injectable } from '@angular/core';
import { StorageService } from './storage.service';
import { ProgressData, TestAttempt } from '../models/models';

function progressKey(username: string) {
  return `gv_progress_${username.toLowerCase()}`;
}

function defaultProgress(): ProgressData {
  return {
    unlockedChapters: 1,
    viewsByChapter: { 1: 0, 2: 0, 3: 0 },
    attemptsByChapter: { 1: [], 2: [], 3: [] },
    flashcardStatsByChapter: { 1: { known: 0, unknown: 0 }, 2: { known: 0, unknown: 0 }, 3: { known: 0, unknown: 0 } }
  };
}

@Injectable({ providedIn: 'root' })
export class ProgressService {
  constructor(private storage: StorageService) {}

  getProgress(username: string): ProgressData {
    return this.storage.getJson(progressKey(username), defaultProgress());
  }

  saveProgress(username: string, data: ProgressData): void {
    this.storage.setJson(progressKey(username), data);
  }

  trackChapterView(username: string, chapterId: number): void {
    const p = this.getProgress(username);
    p.viewsByChapter[chapterId] = (p.viewsByChapter[chapterId] ?? 0) + 1;
    this.saveProgress(username, p);
  }

  addAttempt(username: string, attempt: TestAttempt): void {
    const p = this.getProgress(username);
    const list = p.attemptsByChapter[attempt.chapterId] ?? [];
    list.unshift(attempt);
    p.attemptsByChapter[attempt.chapterId] = list;

    // Adaptive unlock rule: if last attempt >= 70% unlock next chapter
    if (attempt.percent >= 70) {
      p.unlockedChapters = Math.max(p.unlockedChapters, Math.min(3, attempt.chapterId + 1));
    }
    this.saveProgress(username, p);
  }

  isChapterUnlocked(username: string, chapterId: number): boolean {
    const p = this.getProgress(username);
    return chapterId <= p.unlockedChapters;
  }

  updateFlashcardStats(username: string, chapterId: number, knownDelta: number, unknownDelta: number): void {
    const p = this.getProgress(username);
    const s = p.flashcardStatsByChapter[chapterId] ?? { known: 0, unknown: 0 };
    s.known += knownDelta;
    s.unknown += unknownDelta;
    p.flashcardStatsByChapter[chapterId] = s;
    this.saveProgress(username, p);
  }
}
