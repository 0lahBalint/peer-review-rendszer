  import { Component, OnInit } from '@angular/core';
  import { Router } from '@angular/router';
  import { AuthService } from '../../services/auth.service';
import { IonHeader, IonToolbar, IonTitle, IonButtons, IonButton } from "@ionic/angular/standalone";

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss'],
  imports: [IonHeader, IonToolbar, IonTitle, IonButtons, IonButton],
})
export class HeaderComponent  implements OnInit {
  constructor(private router: Router, private authService: AuthService) { }

  get userName(): string {
    const user = this.authService.getUser();
    return user?.name || '';
  }

  ngOnInit() {}

  logout() {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
