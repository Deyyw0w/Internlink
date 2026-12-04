import { Injectable, signal } from '@angular/core';
import { supabase } from '../../environments/supabase.config';

export interface StudentProfile {
  id: string;
  full_name: string;
  email: string;
  student_id: string;
  degree_program: string;
  department_name: string;
  department_abbreviation: string;
  practicum_hours: number;
  mobile: string;
  role: string;
  created_at: string;
  updated_at: string;
}

/**
 * Shared profile state so the dashboard page and the topbar
 * both render the same real Supabase data instead of hardcoded values.
 * Uses Angular signals so zoneless change detection picks up updates.
 */
@Injectable({ providedIn: 'root' })
export class ProfileService {
  profile = signal<StudentProfile | null>(null);
  loading = signal(true);
  error = signal<string | null>(null);

  private async fetchProfileWithRetry(userId: string, retries: number = 3, delayMs: number = 800): Promise<StudentProfile | null> {
    let lastError: any = null;

    for (let attempt = 1; attempt <= retries; attempt++) {
      try {
        const { data: profile, error } = await supabase
          .from('profiles')
          .select('*')
          .eq('id', userId)
          .single();

        if (error || !profile) {
          // Profile row genuinely missing — not a transient failure, don't retry
          return null;
        }

        return profile;
      } catch (err) {
        lastError = err;
        console.warn(`[ProfileService] Attempt ${attempt}/${retries} failed for user ${userId}:`, err);
        if (attempt < retries) {
          await new Promise((resolve) => setTimeout(resolve, delayMs * attempt));
        }
      }
    }

    console.error('[ProfileService] All retry attempts failed for user', userId, lastError);
    return null;
  }

  async loadProfile(userId: string): Promise<void> {
    this.loading.set(true);
    this.error.set(null);

    try {
      const profile = await this.fetchProfileWithRetry(userId);

      if (!profile) {
        this.profile.set(null);
        this.error.set('Unable to load your student credentials. Please try again.');
        return;
      }

      this.profile.set(profile);
      this.error.set(null);
    } catch (err) {
      console.error('[ProfileService] Error loading profile:', err);
      this.profile.set(null);
      this.error.set(err instanceof Error ? err.message : 'Failed to load profile.');
    } finally {
      this.loading.set(false);
    }
  }

  computeInitials(fullName: string): string {
    return fullName
      .split(' ')
      .map(part => part.charAt(0).toUpperCase())
      .slice(0, 2)
      .join('');
  }
}
