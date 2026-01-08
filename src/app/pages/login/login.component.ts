import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { LearningStyle } from '../../models/models';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent {
  username = '';
  learningStyle: LearningStyle = 'visual';
  error = '';

  // ważne: key jest typowany jako LearningStyle, a nie string
  styles: Array<{ key: LearningStyle; label: string; desc: string }> = [
    { key: 'visual', label: 'Visual', desc: 'Images, lists, quick scanning.' },
    { key: 'auditory', label: 'Auditory', desc: 'Listen + repeat using speech.' },
    { key: 'kinesthetic', label: 'Kinesthetic', desc: 'Flashcards and typing (active recall).' }
  ];

  constructor(private auth: AuthService, private router: Router) {}

  // HTML woła loginOrCreate(), więc metoda musi się tak nazywać
  loginOrCreate(): void {
    this.error = '';
    try {
      this.auth.upsertUser(this.username, this.learningStyle);
      this.router.navigateByUrl('/dashboard');
    } catch (e: any) {
      this.error = e?.message ?? 'Could not login.';
    }
  }
}
