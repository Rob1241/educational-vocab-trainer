import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { ContentService } from '../../services/content.service';
import { AuthService } from '../../services/auth.service';
import { ProgressService } from '../../services/progress.service';
import { Chapter } from '../../models/models';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {

  chapters: Chapter[] = [];

  constructor(
    private content: ContentService,
    public auth: AuthService,
    private progress: ProgressService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.chapters = this.content.getChapters();
  }

  isUnlocked(chapterId: number): boolean {
    const u = this.auth.currentUser;
    if (!u) return false;
    return this.progress.isChapterUnlocked(u.username, chapterId);
  }

  openChapter(id: number): void {
    if (this.isUnlocked(id)) {
      this.router.navigate(['/chapter', id]);
    }
  }

  openTest(id: number): void {
    if (this.isUnlocked(id)) {
      this.router.navigate(['/test', id]);
    }
  }
}
