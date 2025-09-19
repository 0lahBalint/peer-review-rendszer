import { Component, OnInit } from '@angular/core';
import { IonGrid, IonRow, IonCol, IonIcon, IonButton, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonBadge } from '@ionic/angular/standalone';

@Component({
  selector: 'app-task-list',
  templateUrl: './task-list.component.html',
  styleUrls: ['./task-list.component.scss'],
  imports: [IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonGrid, IonRow, IonCol, IonIcon, IonBadge, IonButton],
})
export class TaskListComponent  implements OnInit {

  constructor() { }

  ngOnInit() {}

}
