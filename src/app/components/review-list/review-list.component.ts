import { Component, OnInit } from '@angular/core';
import { reviews } from '../../models/review.model';
import { submissions } from '../../models/submission.model';
import { tasks } from '../../models/task.model';
import { courses } from '../../models/course.model';
import { IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonGrid, IonRow, IonCol, IonIcon, IonButton } from '@ionic/angular/standalone';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-review-list',
  templateUrl: './review-list.component.html',
  styleUrls: ['./review-list.component.scss'],
  imports: [CommonModule, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonGrid, IonRow, IonCol, IonIcon, IonButton],
})
export class ReviewListComponent implements OnInit {
  constructor() { }

  ngOnInit() {}
}
