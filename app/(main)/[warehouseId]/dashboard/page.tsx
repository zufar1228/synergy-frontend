/**
 * @file page.tsx
 * @purpose Warehouse detail dashboard — areas with system status overview
 * @usedBy Next.js app router (/[warehouseId]/dashboard)
 * @deps WarehouseSummaryStats, lib/api, supabase/server
 * @exports WarehouseDashboardPage (default)
 * @sideEffects API calls (getWarehouseDetails, getActiveAlerts)
 */

// frontend/app/(main)/[warehouseId]/dashboard/page.tsx
import { createClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import { getWarehouseDetails } from '@/lib/api/warehouses';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { MapPin, AlertCircle } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

// Komponen Halaman
export default async function WarehouseDashboardPage({
  params
}: {
  params: { warehouseId: string };
}) {
  // PERUBAHAN 2: Tambahkan pengecekan sesi autentikasi
  const supabase = await createClient();
  const {
    data: { user }
  } = await supabase.auth.getUser();

  if (!user) {
    redirect('/login');
  }

  const {
    data: { session }
  } = await supabase.auth.getSession();

  if (!session) {
    redirect('/login');
  }

  const { warehouseId } = await params;
  let warehouse = null;

  try {
    warehouse = await getWarehouseDetails(warehouseId, session.access_token);
  } catch (error) {
    console.error('Failed to fetch warehouse details:', error);
  }

  // Menangani state jika gudang tidak ditemukan
  if (!warehouse) {
    return (
      <div className="flex justify-center mt-10">
        <Card className="max-w-md w-full border-2 border-border shadow-shadow">
          <CardHeader className="text-center pb-2">
            <div className="mx-auto bg-destructive/10 w-12 h-12 rounded-full flex items-center justify-center mb-4">
              <AlertCircle className="w-6 h-6 text-destructive" />
            </div>
            <CardTitle className="text-2xl font-bold">Gudang Tidak Ditemukan</CardTitle>
          </CardHeader>
          <CardContent className="text-center space-y-6">
            <p className="text-muted-foreground">
              Gudang dengan ID yang Anda cari tidak ada atau Anda tidak memiliki
              akses.
            </p>
            <Button asChild variant="neutral">
              <Link href="/dashboard">
                Kembali ke Dashboard
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-3xl font-bold">{warehouse.name}</h1>
      {warehouse.location && (
        <p className="text-lg text-muted-foreground flex items-center gap-2 mb-8">
          <MapPin className="w-5 h-5" />
          {warehouse.location}
        </p>
      )}

      <h2 className="text-2xl font-semibold mb-4">Daftar Area</h2>

      {warehouse.areas.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {warehouse.areas.map((area) => (
            <Card key={area.id}>
              <CardHeader>
                <CardTitle>{area.name}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <h4 className="font-semibold text-sm">Sistem Aktif:</h4>
                {area.active_systems.length > 0 ? (
                  area.active_systems.map((system) => (
                    <Link
                      href={`/${warehouse.id}/${area.id}/${system.system_type}`}
                      key={system.system_type}
                      className="flex justify-between p-2 rounded-base border-2 border-border hover:bg-secondary transition-colors"
                    >
                      <span className="capitalize">{system.system_type}</span>
                      <span className="font-bold">
                        {system.device_count} Perangkat
                      </span>
                    </Link>
                  ))
                ) : (
                  <p className="text-sm text-muted-foreground italic">
                    Tidak ada sistem aktif.
                  </p>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <div className="text-center mt-10 p-6 rounded-base border-2 border-border shadow-shadow">
          <h3 className="text-xl font-semibold">Belum Ada Area</h3>
          <p className="text-muted-foreground mt-2">
            Tambahkan area baru untuk gudang ini di halaman management.
          </p>
        </div>
      )}
    </div>
  );
}
