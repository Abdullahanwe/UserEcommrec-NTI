import { Component,OnInit } from '@angular/core';
import { ProfileService } from '../../../core/services/profile/profile.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-profile-service',
  imports: [CommonModule],
  templateUrl: './profile.html',
  styleUrl: './profile.css'
})
export class Profile implements OnInit{


  user: any = null;
  loading = true;

  constructor(private profileService: ProfileService) {}

  ngOnInit(): void {
    this.loadProfile();
  }

  loadProfile() {
    this.profileService.getProfile().subscribe({
      next: (res) => {
        this.user = res.data.user;
        this.loading = false;
      },
      error: (err) => {
        console.error(err);
        this.loading = false;
      }
    });
  }
}
