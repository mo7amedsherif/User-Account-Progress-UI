import { Component } from '@angular/core';
import { Course,users } from '../course'; 
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-account',
  imports: [CommonModule],
  templateUrl: './account.component.html',
  styleUrl: './account.component.css'
})
export class AccountComponent {
    user:users[]= [
      {'id': 1, 'name': 'mohamed sherif', 'role': 'student', 'courses':
        [
          { id: 2, name: 'html', progress: 90 },
          { id: 3, name: 'css', progress: 80 },
          { id: 4, name: 'bootstrap', progress: 50 }
        ]
      },
      {'id': 2, 'name': 'ahmed mohamed', 'role': 'student', 'courses':
        [
          { id: 1, name: 'angular', progress: 60 },
          { id: 3, name: 'css', progress: 80 },
          { id: 4, name: 'bootstrap', progress: 50 }
        ]
      },
      {'id': 3, 'name': 'karim nashat', 'role': 'instructor', 'courses':
        [
          { id: 1, name: 'angular', progress: 90 },
          { id: 2, name: 'html', progress: 95 },
          { id: 3, name: 'css', progress: 95 },
          { id: 4, name: 'bootstrap', progress: 95 },
          { id: 5, name: 'jquary', progress: 95}
        ]
      },
      {'id': 4, 'name': 'ahmed mohamed', 'role': 'student', 'courses':
        [
          { id: 1, name: 'angular', progress: 60 },
          { id: 2, name: 'html', progress: 80 },
          { id: 3, name: 'css', progress: 80 },
          { id: 4, name: 'bootstrap', progress: 50 }
        ]
      },
    ];
    
  idslect =1;
  get slector():users |undefined{
    return this.user.find(x => x.id == this.idslect) ;
  }
  updateprogress(user:users,courseid:number){
    const courcetargit=user.courses.find(x =>x.id==courseid);
    if (courcetargit) {
        courcetargit.progress = Math.min(courcetargit.progress + 5, 100);
        
        if (courcetargit.progress === 100) {
          alert(`congratulation ${courcetargit.name} you have completed the course `);
        }
      }
  }
    stars=[
      { id: 1, active:false},
      { id: 2, active:false},
      { id: 3, active:false},
      { id: 4, active:false},
      { id: 5, active:false}
    ]
    activestar(starid:number){
      this.stars.forEach(star => {
        star.active = star.id <= starid;
      });
    }
  }


