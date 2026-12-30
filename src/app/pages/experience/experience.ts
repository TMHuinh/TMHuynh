import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { SiteService } from '../../services/site.service';
import { Timeline } from '../../components/timeline/timeline';
import { ContactCta } from '../../components/contact-cta/contact-cta';
import { PageHeading } from '../../components/page-heading/page-heading';

@Component({
  selector: 'app-experience',
  imports: [PageHeading, Timeline, ContactCta],
  templateUrl: './experience.html',
  styleUrl: './experience.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Experience {
  protected readonly site = inject(SiteService);
}
