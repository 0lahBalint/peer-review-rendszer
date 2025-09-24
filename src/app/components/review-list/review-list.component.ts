import { Component, OnInit } from '@angular/core';
import { reviews } from '../../models/review.model';
import { submissions } from '../../models/submission.model';
import { tasks } from '../../models/task.model';
import { courses } from '../../models/course.model';
import { IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonGrid, IonRow, IonCol, IonIcon, IonButton } from '@ionic/angular/standalone';
import { CommonModule } from '@angular/common';
import { AuthService } from 'src/app/services/auth.service';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-review-list',
  templateUrl: './review-list.component.html',
  styleUrls: ['./review-list.component.scss'],
  imports: [CommonModule, RouterModule, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonGrid, IonRow, IonCol, IonIcon, IonButton],
})
export class ReviewListComponent implements OnInit {
  constructor(private authService: AuthService) { }

  get userReviews(): { courseName: string, taskName: string, taskId: string, submissionId: string, reviewDeadline: Date, status: string }[] {
    const user = this.authService.getUser();
    if (!user) return [];
    // Saját beadások
    const userSubmissions = submissions.filter((s: any) => s.userNeptun === user.neptun);
    return userSubmissions
      .map((submission: any) => {
        // Van-e másik beadás ugyanarra a feladatra?
        const otherSubmissionExists = submissions.some((s: any) => s.taskId === submission.taskId && s.userNeptun !== user.neptun);
        if (!otherSubmissionExists) return null;
        const task = tasks.find((t: any) => t.id === submission.taskId);
        if (!task) return null;
        const course = courses.find((c: any) => c.taskIds.includes(task.id));
        if (!course) return null;
        // Státusz: hány review-t adott le a user az adott taskhoz
        const eligibleSubmissions = submissions.filter((s: any) => s.taskId === task.id && s.userNeptun !== user.neptun);
        const userReviewsForTask = reviews.filter((r: any) => r.reviewerNeptun === user.neptun && eligibleSubmissions.some((s: any) => s.id === r.submissionId));
        const status = `${userReviewsForTask.length} / ${task.reviewCount}`;
        return {
          courseName: course.name,
          taskName: task.name,
          taskId: task.id,
          submissionId: submission.id,
          reviewDeadline: task.reviewDeadline,
          status
        };
      })
      .filter((item: any): item is { courseName: string, taskName: string, taskId: string, submissionId: string, reviewDeadline: Date, status: string } => item !== null);
  }

  ngOnInit() {}
}
