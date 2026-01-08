import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { RouterLink } from '@angular/router';

import { AuthService } from '../../services/auth.service';
import { ContentService } from '../../services/content.service';
import { ProgressService } from '../../services/progress.service';
import { Question, TestAttempt } from '../../models/models';

@Component({
  selector: 'app-test',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './test.component.html',
  styleUrls: ['./test.component.scss']
})
export class TestComponent implements OnInit {

  chapterId = 1;

  questions: Question[] = [];
  answers: Record<string, number | boolean | string | null> = {};

  submitted = false;

  score = 0;
  maxScore = 0;
  percent = 0;
  message = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private auth: AuthService,
    private content: ContentService,
    private progress: ProgressService
  ) {}

  ngOnInit(): void {
    const user = this.auth.currentUser;
    this.chapterId = Number(this.route.snapshot.paramMap.get('id'));

    if (!user || !this.progress.isChapterUnlocked(user.username, this.chapterId)) {
      this.router.navigateByUrl('/dashboard');
      return;
    }

    this.questions = this.content.getQuestionsByChapter(this.chapterId);
    this.maxScore = this.questions.reduce((sum, q) => sum + q.points, 0);

    // initialize answers
    for (const q of this.questions) {
      if (q.type === 'fill') {
        this.answers[q.id] = '';
      } else {
        this.answers[q.id] = null; // mcq -> number, true/false -> boolean
      }
    }
  }

  goDashboard(): void {
    this.router.navigateByUrl('/dashboard');
  }
  

  submit(): void {
    if (this.submitted) return;
    this.submitted = true;

    let total = 0;

    for (const q of this.questions) {
      const a = this.answers[q.id];

      if (q.type === 'mcq') {
        if (typeof a === 'number' && a === q.correctIndex) {
          total += q.points;
        }
      }

      if (q.type === 'truefalse') {
        if (typeof a === 'boolean' && a === q.correct) {
          total += q.points;
        }
      }

      if (q.type === 'fill') {
        const text = String(a ?? '').trim().toLowerCase();
        if (text === q.correctAnswer.trim().toLowerCase()) {
          total += q.points;
        }
      }
    }

    this.score = total;
    this.percent = this.maxScore
      ? Math.round((total / this.maxScore) * 100)
      : 0;

    if (this.percent >= 90) {
      this.message = 'Excellent! Outstanding work!';
    } else if (this.percent >= 70) {
      this.message = 'Well done! You can move to the next chapter.';
    } else if (this.percent >= 50) {
      this.message = 'Not bad, but you need repetition.';
    } else {
      this.message = 'You need repetition! Review the lesson and try again.';
    }

    const attempt: TestAttempt = {
      chapterId: this.chapterId,
      attemptedAtIso: new Date().toISOString(),
      score: this.score,
      maxScore: this.maxScore,
      percent: this.percent
    };

    this.progress.addAttempt(this.auth.currentUser!.username, attempt);
  }

  // used in HTML for correct / wrong styling
  isCorrect(q: Question): boolean | null {
    if (!this.submitted) return null;

    const a = this.answers[q.id];

    if (q.type === 'mcq') {
      if (typeof a !== 'number') return false;
      return a === q.correctIndex;
    }

    if (q.type === 'truefalse') {
      if (typeof a !== 'boolean') return false;
      return a === q.correct;
    }

    // fill
    const text = String(a ?? '').trim().toLowerCase();
    return text === q.correctAnswer.trim().toLowerCase();
  }
}
