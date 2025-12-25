import { Component, OnInit } from '@angular/core';
import { HttpClientModule, HttpClient } from '@angular/common/http';
import { API_BASE_URL } from '../api';

interface QuizResult {
  type: string;
  difficulty: string;
  category: string;
  question: string;
  correct_answer: string;
  incorrect_answers: string[];
}

interface QuizResponse {
  response_code: number;
  results: QuizResult[];
}

@Component({
  selector: 'app-question-card',
  templateUrl: './question-card.component.html',
  styleUrls: ['./question-card.component.css']
})
export class QuestionCardComponent implements OnInit {

  constructor(private http: HttpClient) { }
  optionList: string[] = []
  spinner: boolean = true
  question: string = ""
  selectedOption: string = ""
  correctAnswer: string = ""
  isCorrect = false;
  isWrong = false;
  correctBgColor = false
  correctTimes: number = 0
  wrongTimes: number = 0
  submitBtn : boolean = false

  ngOnInit(): void {
    this.http.get<QuizResponse>(API_BASE_URL).subscribe((data) => {
      console.log(data);
      this.question = data.results[0].question
      this.optionList = [
        ...data.results[0].incorrect_answers,
        data.results[0].correct_answer
      ];

      this.optionList = this.optionList
        .map(value => ({ value, sort: Math.random() }))
        .sort((a, b) => a.sort - b.sort)
        .map(({ value }) => value);

      this.correctAnswer = data.results[0].correct_answer
      this.spinner = false
    })
  } 
 

  selectAnswer(option: any) {
    this.selectedOption = option
  }

  submit() {
    if (this.correctAnswer == this.selectedOption) {
      this.isCorrect = true;
      this.isWrong = false;
      this.correctTimes++
      setTimeout(() => {
        window.location.reload();
      }, 500);
    } else {
      this.isCorrect = false;
      this.isWrong = true;
      this.correctBgColor = true
      this.wrongTimes++
      setTimeout(() => {
        window.location.reload();
      }, 500);

    }  
  }
}
