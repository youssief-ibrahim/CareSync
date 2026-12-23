import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';
import { Language } from '../../../../core/services/language/language';

@Component({
  selector: 'app-departments',
  imports: [RouterLink, TranslatePipe],
  templateUrl: './departments.html',
  styleUrl: './departments.css',
})
export class Departments {

  private readonly translate = inject(TranslateService);
  private readonly language = inject(Language);

  search = signal('');

  departments = [
    { id: 1, name: 'cardiology', icon: 'fa-heart-pulse' },
    { id: 2, name: 'neurology', icon: 'fa-brain' },
    { id: 3, name: 'orthopedics', icon: 'fa-bone' },
    { id: 4, name: 'pediatrics', icon: 'fa-baby' },
    { id: 5, name: 'ophthalmology', icon: 'fa-eye' },
    { id: 6, name: 'dentistry', icon: 'fa-tooth' },
    { id: 7, name: 'dermatology', icon: 'fa-hand-dots' },
    { id: 8, name: 'internalmedicine', icon: 'fa-stethoscope' },
    { id: 9, name: 'ent', icon: 'fa-ear-listen' }
  ];

  filteredDepartments = computed(() => {
    this.language.currentLanguage();

    const search = this.search().trim().toLowerCase();

    return this.departments.filter(department => {
      const name = this.translate.instant(
        `departments.items.${department.name}.title`
      ).toLowerCase();

      return name.includes(search);
    });
  });
}