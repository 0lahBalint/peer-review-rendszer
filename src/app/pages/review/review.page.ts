import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonGrid, IonRow, IonCol, IonButton, IonTextarea, IonContent, IonLabel, IonCardSubtitle, IonText, IonInput, IonItem } from '@ionic/angular/standalone';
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
  imports: [CommonModule, FormsModule, HeaderComponent, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonButton, IonGrid, IonRow, IonCol, IonTextarea, RouterModule, IonContent, IonLabel, IonCardSubtitle, IonText, IonInput, IonItem]
})
export class ReviewPage implements OnInit {
  task: any = null;
  submission: any = null;
  review: any = null;

  constructor(private route: ActivatedRoute) {}

  moduleScore: number = 0;
pipeScore: number = 0;

onModuleScoreChange(event: any) {
  const value = parseFloat(event.target.value);
  this.moduleScore = isNaN(value) ? 0 : Math.min(Math.max(value, 0), 5);
}

onPipeScoreChange(event: any) {
  const value = parseFloat(event.target.value);
  this.pipeScore = isNaN(value) ? 0 : Math.min(Math.max(value, 0), 3);
}

increaseModuleScore() {
  if (this.moduleScore < 5) {
    this.moduleScore = Math.min(this.moduleScore + 0.5, 5);
  }
}

decreaseModuleScore() {
  if (this.moduleScore > 0) {
    this.moduleScore = Math.max(this.moduleScore - 0.5, 0);
  }
}

increasePipeScore() {
  if (this.pipeScore < 3) {
    this.pipeScore = Math.min(this.pipeScore + 1, 3);
  }
}

decreasePipeScore() {
  if (this.pipeScore > 0) {
    this.pipeScore = Math.max(this.pipeScore - 1, 0);
  }
}

getTotalScore(): number {
  return this.moduleScore + this.pipeScore;
}

  ngOnInit() {
    const taskId = this.route.snapshot.paramMap.get('taskId');
    const submissionId = this.route.snapshot.paramMap.get('submissionId');
    this.task = tasks.find((t: any) => t.id === taskId);
    this.submission = submissions.find((s: any) => s.id === submissionId);
    this.review = reviews.find((r: any) => r.submissionId === submissionId);
  }

}
