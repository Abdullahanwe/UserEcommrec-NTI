import { Component } from '@angular/core';
import { ITestimonial, TestimonialService } from '../../../core/services/testimonial/testimonial.service';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-testimonial-list',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './testimonial-list.html',
  styleUrl: './testimonial-list.css'
})
export class TestimonialList {

  testimonials: ITestimonial[] = [];
  form!: FormGroup;
  constructor(private testimonialService: TestimonialService, private fb: FormBuilder) { }

  ngOnInit(): void {
   
    const role = localStorage.getItem('role');


    this.form = this.fb.group({
      name: ['', Validators.required],
      role: ['', Validators.required],
      message: ['', Validators.required]
    });
  }
  addTestimonial() {
    if (this.form.invalid) return;
    this.testimonialService.create(this.form.value).subscribe({
      next: () => {
        this.form.reset();
      },
      error: (err: any) => console.error(err)
    });
  }
}
