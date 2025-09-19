import { Component, OnInit } from '@angular/core';
import { IonGrid, IonRow, IonCol, IonIcon, IonButton, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonBadge } from '@ionic/angular/standalone';
import { AuthService } from '../../services/auth.service';
import { courses } from '../../models/course.model';
import { tasks } from '../../models/task.model';
import { CommonModule, DatePipe } from '@angular/common';

@Component({
  selector: 'app-task-list',
  templateUrl: './task-list.component.html',
  styleUrls: ['./task-list.component.scss'],
  imports: [CommonModule, DatePipe, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonGrid, IonRow, IonCol, IonIcon, IonBadge, IonButton],
})
export class TaskListComponent  implements OnInit {
  constructor(private authService: AuthService) { }

  get userTasks(): { courseName: string, task: any }[] {
    const user = this.authService.getUser();
    if (!user) return [];
    const userCourses = courses.filter((c: any) => c.userNeptuns.includes(user.neptun));
    return userCourses
      .map((course: any) =>
        course.taskIds
          .map((taskId: string) => {
            const task = tasks.find((t: any) => t.id === taskId);
            return task ? { courseName: course.name, task } : null;
          })
          .filter((item: any) => item !== null)
      )
      .reduce((acc: any, val: any) => acc.concat(val), []);
  }

  ngOnInit() {}
}
