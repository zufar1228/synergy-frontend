/**
 * @file page.tsx
 * @purpose User profile page — update profile, password, preferences, push notifications
 * @usedBy Next.js app router (/profile)
 * @deps UpdateProfileForm, UpdatePasswordForm, UpdatePreferencesForm, PushNotificationManager
 * @exports ProfilePage (default)
 * @sideEffects API calls (getMyProfile, getMyPreferences)
 */

// frontend/app/(main)/profile/page.tsx
"use client";

import { useState, useEffect } from "react";
import { createClient } from "@/lib/supabase/client";
import {
  getMyProfile,
  Profile,
  getMyPreferences,
  NotificationPreference,
} from "@/lib/api";
import { UpdateProfileForm } from "@/components/profile/UpdateProfileForm";
import { UpdatePasswordForm } from "@/components/profile/UpdatePasswordForm";
import { UpdatePreferencesForm } from "@/components/profile/UpdatePreferencesForm";
import { PushNotificationManager } from "@/components/profile/PushNotificationManager";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";

export default function ProfilePage() {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [preferences, setPreferences] = useState<
    NotificationPreference[] | null
  >(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;

    const fetchProfileData = async () => {
      const supabase = createClient();
      const {
        data: { session },
      } = await supabase.auth.getSession();

      if (session) {
        try {
          // Ambil profil dan preferensi secara bersamaan
          const [profileData, preferenceData] = await Promise.all([
            getMyProfile(session.access_token),
            getMyPreferences(session.access_token),
          ]);
          setProfile(profileData);
          setPreferences(preferenceData);
        } catch (err) {
          setError("Gagal memuat data profil.");
        }
      }
      setLoading(false);
    };

    fetchProfileData();
  }, [mounted]);

  // Don't render anything until mounted to avoid hydration mismatch
  if (!mounted) {
    return (
      <div>
        <h1 className="text-3xl font-bold mb-6">Profil Saya</h1>
        <div className="space-y-6">
          <Skeleton className="h-48 w-full" />
          <Skeleton className="h-48 w-full" />
          <Skeleton className="h-64 w-full" />
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div>
        <h1 className="text-3xl font-bold mb-6">Profil Saya</h1>
        <div className="space-y-6">
          <Skeleton className="h-48 w-full" />
          <Skeleton className="h-48 w-full" />
          <Skeleton className="h-64 w-full" />
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div>
        <h1 className="text-3xl font-bold mb-6">Profil Saya</h1>
        <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
          <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-base border-2 border-border bg-red-100 dark:bg-red-950 shadow-shadow">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4.5c-.77-.833-2.694-.833-3.464 0L3.34 16.5c-.77.833.192 2.5 1.732 2.5z" />
            </svg>
          </div>
          <p className="text-lg font-bold mb-2">Gagal Memuat Profil</p>
          <p className="text-sm text-muted-foreground mb-6">{error}</p>
          <Button onClick={() => window.location.reload()}>Coba Lagi</Button>
        </div>
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Profil Saya</h1>
      <div className="space-y-6">
        {profile && <UpdateProfileForm profile={profile} />}
        <UpdatePasswordForm />
        {preferences && <UpdatePreferencesForm initialData={preferences} />}
        <PushNotificationManager />
      </div>
    </div>
  );
}
