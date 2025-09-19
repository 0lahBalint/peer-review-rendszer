import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { User, users } from '../../models/user.model';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonInput, IonItem, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonButton } from '@ionic/angular/standalone';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone: true,
  imports: [IonContent, CommonModule, FormsModule, IonItem, IonInput, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonButton]
})
export class LoginPage implements OnInit {
  neptun: string = '';
  password: string = '';

  constructor(private router: Router, private authService: AuthService) { }

  ngOnInit() {}

  login() {
    const foundUser = users.find(u => u.neptun === this.neptun && u.password === this.password);
    if (foundUser) {
      this.authService.login(foundUser);
      this.router.navigate(['/home']);
    } else {
      alert('Hibás azonosító vagy jelszó!');
    }
  }
}
