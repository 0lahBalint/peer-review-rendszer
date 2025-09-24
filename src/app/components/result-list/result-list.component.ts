import { Component, OnInit } from '@angular/core';
import { IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonGrid, IonRow, IonCol, IonIcon, IonButton } from "@ionic/angular/standalone";
import { CommonModule } from '@angular/common';
import { AuthService } from 'src/app/services/auth.service';
import { courses } from '../../models/course.model';
import { tasks } from '../../models/task.model';
import { submissions } from '../../models/submission.model';
import { reviews } from '../../models/review.model';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-result-list',
  templateUrl: './result-list.component.html',
  styleUrls: ['./result-list.component.scss'],
  imports: [CommonModule, IonCard, IonCardHeader, IonCardTitle, IonIcon, IonCardContent, IonGrid, IonRow, IonCol, IonButton, RouterModule],
})
export class ResultListComponent implements OnInit {
  constructor(private authService: AuthService) {}

  get userResults(): { courseName: string, taskName: string, avgScore: number, minScore: number, taskId: string, submissionId: string }[] {
    const user = this.authService.getUser();
    if (!user) return [];
    // Saját beadások
    const userSubmissions = submissions.filter((s: any) => s.userNeptun === user.neptun);
    return userSubmissions
      .map((submission: any) => {
        const task = tasks.find((t: any) => t.id === submission.taskId);
        if (!task) return null;
        const course = courses.find((c: any) => c.taskIds.includes(task.id));
        if (!course) return null;
        // Az adott submission-hez tartozó review-k
        const submissionReviews = reviews.filter((r: any) => r.submissionId === submission.id);
        // Átlagpontszám kiszámítása
        let avgScore = 0;
        if (submissionReviews.length > 0) {
          const allScores = submissionReviews
            .map((r: any) => r.scores.map((s: any) => s.score))
            .reduce((acc: number[], val: number[]) => acc.concat(val), []);
          avgScore = allScores.reduce((sum: number, val: number) => sum + val, 0) / allScores.length;
        }
        return {
          courseName: course.name,
          taskName: task.name,
          avgScore: Math.round(avgScore * 100) / 100,
          minScore: task.minScore,
          taskId: task.id,
          submissionId: submission.id
        };
      })
      .filter((item: any): item is { courseName: string, taskName: string, avgScore: number, minScore: number, taskId: string, submissionId: string } => item !== null);
  }

  ngOnInit() {}
}
