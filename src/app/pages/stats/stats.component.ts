import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { ProgressService } from '../../services/progress.service';

@Component({
  selector: 'app-stats',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './stats.component.html',
  styleUrls: ['./stats.component.scss']
})
export class StatsComponent implements OnInit {

  data: any;

  constructor(
    public auth: AuthService,
    private progress: ProgressService,
    private router: Router
  ) {}

  ngOnInit(): void {
    const u = this.auth.currentUser;
    if (!u) {
      this.router.navigateByUrl('/login');
      return;
    }
    this.data = this.progress.getProgress(u.username);
  }

  attemptsCount(chapterId: number): number {
    return this.data?.attemptsByChapter?.[chapterId]?.length ?? 0;
  }

  bestScore(chapterId: number): number {
    const list = this.data?.attemptsByChapter?.[chapterId] ?? [];
    return list.reduce((m: number, a: any) => Math.max(m, a.percent), 0);
  }

  bestPercent(chapterId: number): number {
    const list = this.data?.attemptsByChapter?.[chapterId] ?? [];
    return list.reduce((m: number, a: any) => Math.max(m, a.percent), 0);
  }
  
}
