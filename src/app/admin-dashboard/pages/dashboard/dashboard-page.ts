import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { NewsCarouselComponent } from '../../news-carousel/news-carousel.component';

export interface StatCard {
  label: string;
  value: string;
  subtext: string;
  tone: 'blue' | 'orange' | 'green' | 'purple';
  icon: 'users' | 'clock' | 'file-text' | 'check' | 'building';
}

export interface NewsItem {
  title: string;
  excerpt: string;
  date: string;
  imageLabel?: string;
}

@Component({
  selector: 'app-admin-dashboard-page',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive, NewsCarouselComponent],
  templateUrl: './dashboard-page.html',
  styleUrls: ['./dashboard-page.css']
})
export class AdminDashboardPageComponent {

  /** Total records count displayed in the header badge. */
  totalRecords(): number {
    return this.statCards().reduce((sum, card) => {
      const num = parseInt(card.value.replace(/,/g, ''), 10);
      return isNaN(num) ? sum : sum + num;
    }, 0);
  }

  /** Stat cards displayed in the dashboard grid. */
  statCards(): StatCard[] {
    return [
      {
        label: 'Pending Documents',
        value: '5',
        subtext: 'Awaiting Verification',
        tone: 'orange',
        icon: 'file-text'
      },
      {
        label: 'Applications Today',
        value: '0',
        subtext: 'Submitted Today',
        tone: 'blue',
        icon: 'users'
      },
      {
        label: 'New Students This Month',
        value: '2',
        subtext: 'Joined This Month',
        tone: 'green',
        icon: 'clock'
      },
      {
        label: 'Active Agencies',
        value: '12',
        subtext: '12 Total',
        tone: 'purple',
        icon: 'building'
      }
    ];
  }

  /** News items for the carousel. */
  newsItems(): NewsItem[] {
    return [
      {
        title: 'Internship Application Period Open',
        excerpt: 'The internship application period for AY 2026-2027 is now open. Submit your applications before the deadline.',
        date: 'Dec 1, 2026',
        imageLabel: 'Announcement'
      },
      {
        title: 'New Partner Agency Registered',
        excerpt: 'TechSolutions Inc. has joined as a new HTE partner offering 5 internship slots.',
        date: 'Nov 28, 2026',
        imageLabel: 'Update'
      },
      {
        title: 'Document Verification Reminder',
        excerpt: 'Please ensure all your documents are uploaded and verified before the end of the month.',
        date: 'Nov 25, 2026',
        imageLabel: 'Reminder'
      }
    ];
  }

  /** Route for each stat card. */
  statRoute(card: StatCard): string {
    switch (card.label) {
      case 'Pending Documents': return '/admin-dashboard/document-checklist';
      case 'Applications Today': return '/admin-dashboard/student-applicants';
      case 'New Students This Month': return '/admin-dashboard/student-applicants';
      case 'Active Agencies': return '/admin-dashboard/partner-agencies';
      default: return '/admin-dashboard/dashboard';
    }
  }

  /** TrackBy function for stat cards. */
  trackByStat = (_: number, card: StatCard): string => card.label;
}
