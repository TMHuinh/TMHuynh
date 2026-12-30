import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { SiteService } from '../../services/site.service';
import { ContactCta } from '../../components/contact-cta/contact-cta';
import { PageHeading } from '../../components/page-heading/page-heading';
import { Tags } from '../../components/tags/tags';

@Component({
  selector: 'app-about',
  imports: [PageHeading, ContactCta, Tags],
  templateUrl: './about.html',
  styleUrl: './about.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class About {
  protected readonly site = inject(SiteService);
}
