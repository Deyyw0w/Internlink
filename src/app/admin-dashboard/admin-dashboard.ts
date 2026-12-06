import { CommonModule } from '@angular/common';
import { Component, HostListener, signal, inject, OnInit, OnDestroy } from '@angular/core';
import { Router, Event, NavigationEnd } from '@angular/router';
import { Subscription } from 'rxjs';
import { RouterOutlet } from '@angular/router';

import { AdminNavbarComponent } from './admin-navbar/admin-navbar.component';
import { AdminSidebarComponent } from './admin-sidebar/admin-sidebar.component';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [AdminNavbarComponent, AdminSidebarComponent, RouterOutlet, CommonModule],
  templateUrl: './admin-dashboard.html',
  styleUrl: './admin-dashboard.css',
})
export class AdminDashboardComponent implements OnInit, OnDestroy {
  /** Sidebar open/closed state (mobile overlay). Starts closed on mobile, irrelevant on desktop. */
  readonly isSidebarOpen = signal(false);

  /** True below the md breakpoint where the sidebar becomes a mobile overlay. */
  readonly isMobile = signal(window.innerWidth < 768);

  readonly router = inject(Router);
  private routerSubscription: Subscription | null = null;

  @HostListener('window:resize')
  onResize(): void {
    this.isMobile.set(window.innerWidth < 768);
    if (!this.isMobile()) this.isSidebarOpen.set(false);
  }

  ngOnInit(): void {
    // Auto-close the mobile sidebar when navigating to a new page so the
    // content details are visible instead of being blocked by the open drawer.
    this.routerSubscription = this.router.events.subscribe((event: Event) => {
      if (event instanceof NavigationEnd && this.isMobile() && this.isSidebarOpen()) {
        this.isSidebarOpen.set(false);
      }
    });
  }

  ngOnDestroy(): void {
    if (this.routerSubscription) {
      this.routerSubscription.unsubscribe();
      this.routerSubscription = null;
    }
    // Always restore body scroll on destroy so the page isn't left locked.
    document.body.style.overflow = '';
  }

  toggleSidebar(): void {
    this.isSidebarOpen.update((v) => !v);
    this.applyBodyScrollLock();
  }

  closeSidebar(): void {
    this.isSidebarOpen.set(false);
    this.applyBodyScrollLock();
  }

  /** Lock body scroll when the mobile sidebar drawer is open so the
   *  page content can't be scrolled behind the overlay. */
  private applyBodyScrollLock(): void {
    if (this.isMobile() && this.isSidebarOpen()) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  }
}
