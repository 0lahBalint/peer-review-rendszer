import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonGrid, IonRow, IonCol, IonButton, IonRange, IonTextarea, IonContent, IonLabel } from '@ionic/angular/standalone';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HeaderComponent } from "src/app/components/header/header.component";
import { RouterModule } from '@angular/router';
import { tasks } from 'src/app/models/task.model';
import { submissions } from 'src/app/models/submission.model';
import { reviews } from 'src/app/models/review.model';

@Component({
  selector: 'app-review',
  templateUrl: './review.page.html',
  styleUrls: ['./review.page.scss'],
  standalone: true,
  imports: [CommonModule, FormsModule, HeaderComponent, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonButton, IonGrid, IonRow, IonCol, IonRange, IonTextarea, RouterModule, IonContent, IonLabel]
})
export class ReviewPage implements OnInit {
  task: any = null;
  submission: any = null;
  review: any = null;

  constructor(private route: ActivatedRoute) {}

  ngOnInit() {
    const taskId = this.route.snapshot.paramMap.get('taskId');
    const submissionId = this.route.snapshot.paramMap.get('submissionId');
    this.task = tasks.find((t: any) => t.id === taskId);
    this.submission = submissions.find((s: any) => s.id === submissionId);
    this.review = reviews.find((r: any) => r.submissionId === submissionId);
  }

}
