import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  selector: 'app-contact',
  imports: [TranslatePipe, ReactiveFormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class Contact {
  private readonly fb = inject(FormBuilder);

  readonly contactItems = [
    { key: 'phone', icon: 'fa-phone' },
    { key: 'email', icon: 'fa-envelope' },
    { key: 'hours', icon: 'fa-clock' }
  ];

  readonly inquiryTypes = ['general','appointment','technical','complaint','other'];

  readonly contactForm = this.fb.nonNullable.group({
    fullName: ['', [Validators.required, Validators.minLength(3)]],
    phone: ['', [Validators.pattern(/^[0-9+]{10,15}$/)]],
    email: ['', [Validators.required, Validators.email]],
    subject: ['', Validators.required],
    inquiryType: ['', Validators.required],
    message: ['', [Validators.required, Validators.minLength(10)]]
  });

  submit(): void {
    if (this.contactForm.invalid) {
      this.contactForm.markAllAsTouched();
      return;
    }
  }
}