import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { DragDropModule, CdkDragDrop, transferArrayItem, moveItemInArray } from '@angular/cdk/drag-drop';

import { AuthService } from '../../services/auth.service';
import { ContentService } from '../../services/content.service';
import { ProgressService } from '../../services/progress.service';
import { Chapter, LearningStyle } from '../../models/models';

type VocabItem = { el: string; en: string; note?: string };
type Target = { en: string; slot: VocabItem[]; correctEl: string; isCorrect?: boolean | null };

@Component({
  selector: 'app-chapter',
  standalone: true,
  imports: [CommonModule, RouterLink, DragDropModule],
  templateUrl: './chapter.component.html',
  styleUrls: ['./chapter.component.scss']
})
export class ChapterComponent implements OnInit {
  chapter?: Chapter;
  style: LearningStyle = 'visual';

  // Speech
  speak(text: string): void {
    const synth = window.speechSynthesis;
    if (!synth) return;
    synth.cancel();
    const u = new SpeechSynthesisUtterance(text);
    // Foreign language now is French (we still store it under vocab.el for compatibility)
    u.lang = 'fr-FR';
    synth.speak(u);
  }

  speakEnglish(text: string): void {
    const synth = window.speechSynthesis;
    if (!synth) return;
    synth.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'en-US';
    synth.speak(u);
  }

  // === Kinesthetic Drag & Drop state ===
  frPool: VocabItem[] = [];
  targets: Target[] = [];
  checked = false;
  correctCount = 0;

  get totalCount(): number {
    return this.targets.length;
  }

  // CDK connected lists ids
  get connectedDropIds(): string[] {
    const ids = ['pool'];
    for (let i = 0; i < this.targets.length; i++) ids.push(this.targetId(i));
    return ids;
  }

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private auth: AuthService,
    private content: ContentService,
    private progress: ProgressService
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    const user = this.auth.currentUser;

    if (!user) {
      this.router.navigateByUrl('/login');
      return;
    }

    if (!this.progress.isChapterUnlocked(user.username, id)) {
      this.router.navigateByUrl('/dashboard');
      return;
    }

    this.chapter = this.content.getChapter(id);
    this.style = user.learningStyle;

    if (this.chapter) {
      this.progress.trackChapterView(user.username, id);

      if (this.style === 'kinesthetic') {
        this.initDragDrop();
      }
    }
  }

  // ===== Drag & Drop =====
  initDragDrop(): void {
    if (!this.chapter) return;

    this.checked = false;
    this.correctCount = 0;

    // Take vocab for the matching game
    const vocab = [...this.chapter.vocab];

    // Shuffle vocab for pool
    this.frPool = this.shuffle([...vocab]);

    // Create targets: English meanings as drop zones
    this.targets = this.shuffle([...vocab]).map(v => ({
      en: v.en,
      correctEl: v.el,
      slot: [],
      isCorrect: null
    }));
  }

  dropOnPool(event: CdkDragDrop<VocabItem[]>): void {
    // Allow reorder inside pool
    if (event.previousContainer === event.container) {
      moveItemInArray(event.container.data, event.previousIndex, event.currentIndex);
      return;
    }

    // Move item from target slot back to pool
    transferArrayItem(
      event.previousContainer.data,
      event.container.data,
      event.previousIndex,
      event.currentIndex
    );

    this.checked = false;
    this.targets.forEach(t => (t.isCorrect = null));
  }

  dropOnTarget(event: CdkDragDrop<VocabItem[]>, targetIndex: number): void {
    const target = this.targets[targetIndex];

    // Reorder within the slot (not really needed, but safe)
    if (event.previousContainer === event.container) {
      moveItemInArray(event.container.data, event.previousIndex, event.currentIndex);
      return;
    }

    // If slot already has an item, send it back to pool first
    if (target.slot.length === 1) {
      const back = target.slot.pop()!;
      this.frPool.unshift(back);
    }

    // Move dragged item into target slot
    transferArrayItem(
      event.previousContainer.data,
      event.container.data,
      event.previousIndex,
      0
    );

    this.checked = false;
    this.targets.forEach(t => (t.isCorrect = null));
  }

  checkMatches(): void {
    if (!this.chapter) return;

    let correct = 0;
    for (const t of this.targets) {
      const placed = t.slot[0]?.el;
      const ok = placed === t.correctEl;
      t.isCorrect = ok;
      if (ok) correct++;
    }

    this.correctCount = correct;
    this.checked = true;

    // save simple stats using the existing flashcard counters
    const user = this.auth.currentUser;
    if (user) {
      const known = correct;
      const unknown = this.targets.length - correct;
      this.progress.updateFlashcardStats(user.username, this.chapter.id, known, unknown);
    }
  }

  resetGame(): void {
    this.initDragDrop();
  }

  private targetId(i: number): string {
    return `target-${i}`;
  }

  private shuffle<T>(arr: T[]): T[] {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }
}
