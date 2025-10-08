import { Component } from '@angular/core';

@Component({
  selector: 'app-exercise',
  templateUrl: './exercise.component.html',
  styleUrls: ['./exercise.component.css']
})
export class ExerciseComponent {

  roles: string[] = ['Developer', 'Tester', 'Architect', 'Designer', 'Other'];

  selectedRole: string = this.roles[0];
  
  developerActions: string[] = ['Code Code Code', 'Bingo', 'Find Coffee!'];
  testerActions: string[] = ['Report Bugs', 'Reopen Bugs', 'Chill!!'];
  architectActions: string[] = ['Do crazy stuff', 'Cloud mess', 'Stroll!'];
  designerActions: string[] = ['Out of world', 'Really??', 'Draw anything'];
  otherActions: string[] = ['Why you are here???'];
  
  selectedDeveloperAction: string = '';
  selectedTesterAction: string = '';
  selectedArchitectAction: string = '';
  selectedDesignerAction: string = '';
  selectedOtherAction: string = '';
  
  changePhone(selected: string) {
    this.selectedRole = selected;
    // reset selected actions when role changes
    this.selectedDeveloperAction = '';
    this.selectedTesterAction = '';
    this.selectedArchitectAction = '';
    this.selectedDesignerAction = '';
    this.selectedOtherAction = '';
  }
  
  developerAction(action: string) {
    this.selectedDeveloperAction = action;
  }
  
  testerAction(action: string) {
    this.selectedTesterAction = action;
  }
  
  architectAction(action: string) {
    this.selectedArchitectAction = action;
  }
  
  designerAction(action: string) {
    this.selectedDesignerAction = action;
  }
  
  otherAction(action: string) {
    this.selectedOtherAction = action;
  }

  Std_list = [
    { SrlNo: 1, Name: 'John Doe1', Course: 'BE', Grade: 'A' },
    { SrlNo: 2, Name: 'John Doe2', Course: 'BSc', Grade: 'B' },
    { SrlNo: 3, Name: 'John Doe3', Course: 'BCom', Grade: 'A' },
    { SrlNo: 4, Name: 'John Doe4', Course: 'B.Tech', Grade: 'C' },
    { SrlNo: 5, Name: 'John Doe5', Course: 'MCA', Grade: 'B' },
    { SrlNo: 6, Name: 'John Doe6', Course: 'MSc', Grade: 'B' },
    { SrlNo: 7, Name: 'John Doe7', Course: 'MBA', Grade: 'A' },
    { SrlNo: 8, Name: 'John Doe8', Course: 'MSc.', Grade: 'C' },
    { SrlNo: 9, Name: 'John Doe9', Course: 'MA', Grade: 'D' },
    { SrlNo: 10, Name: 'John Doe10', Course: 'M.Tech', Grade: 'A' },
  ];
  getStyle(grade: string) {
    switch (grade) {
      case 'A':
        return { color: 'red', 'font-size': '20px' };
      case 'B':
        return { color: 'blue', 'font-size': '18px' };
      case 'C':
        return { color: 'green', 'font-size': '16px' };
      case 'D':
        return { color: 'black', 'font-size': '14px' };
      default:
        return { color: 'gray', 'font-size': '12px' };
    }
  }
  
  getFontSize(grade: string): string {
    switch (grade) {
      case 'A':
        return '20px';
      case 'B':
        return '18px';
      case 'C':
        return '16px';
      case 'D':
        return '14px';
      default:
        return '12px';
    }
  }
  

 
}
