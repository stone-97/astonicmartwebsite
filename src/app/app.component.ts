import { Component, OnInit } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs/operators';
import { SeoService } from './core/services/seo.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {

  title = 'astonicmarts';

  isAdPage = false;

  constructor(
    private seoService: SeoService,
    private router: Router
  ) { }

  ngOnInit(): void {

    this.router.events
      .pipe(
        filter((event): event is NavigationEnd => event instanceof NavigationEnd)
      )
      .subscribe(event => {

        if (event instanceof NavigationEnd) {

          // Check if current page is a Facebook Ad landing page
          this.isAdPage =
            event.urlAfterRedirects.startsWith('/facebook-ad');

          // Add/remove class on the body
          if (this.isAdPage) {
            document.body.classList.add('ad-page');
          } else {
            document.body.classList.remove('ad-page');

            // Load Tawk only on normal website pages
            this.loadTawk();
          }

          // Update SEO
          this.seoService.updateSeoFromRoute(
            event.urlAfterRedirects
          );

        }

      });

  }

  private loadTawk(): void {

    // Prevent Tawk from loading more than once
    if ((window as any).Tawk_API) {
      return;
    }

    (window as any).Tawk_API = {};
    (window as any).Tawk_LoadStart = new Date();

    (window as any).Tawk_API.onLoad = function () {

      (window as any).Tawk_API.minimize();

      setTimeout(function () {
        (window as any).Tawk_API.minimize();
        window.dispatchEvent(new Event('resize'));
      }, 500);

      setTimeout(function () {
        (window as any).Tawk_API.minimize();
        window.dispatchEvent(new Event('resize'));
      }, 1500);

    };

    const script = document.createElement('script');

    script.async = true;

    script.src =
      'https://embed.tawk.to/69933167784c381c37db213a/1jhjfi06g';

    script.charset = 'UTF-8';

    script.setAttribute('crossorigin', '*');

    document.head.appendChild(script);
  }

}