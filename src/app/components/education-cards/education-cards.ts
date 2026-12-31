import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { SiteService } from '../../services/site.service';

@Component({
  selector: 'app-education-cards',
  templateUrl: './education-cards.html',
  styleUrl: './education-cards.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class EducationCards {
  protected readonly site = inject(SiteService);
}
