/**
 * @file page.tsx
 * @purpose Management page for areas — list, create, edit, delete
 * @usedBy Next.js app router (/management/areas)
 * @deps AreasActions, lib/api, supabase/server
 * @exports AreasPage (default)
 * @sideEffects API calls (getAreas)
 */

// frontend/app/(main)/management/areas/page.tsx
import { cookies } from "next/headers";
import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { EmptyState } from '@/components/shared/EmptyState';
import { LayoutGrid } from 'lucide-react';
import { getAreas, Area } from "@/lib/api";
import {
  AddAreaButton,
  AreaActionButtons,
} from "@/components/actions/AreaActions";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { DEMO_AREAS } from "@/lib/demo/mock-data";

export default async function ManageAreasPage() {
  const cookieStore = await cookies();
  const isDemoMode = cookieStore.get('demo-mode')?.value === 'true';

  let areas: Area[] = [];

  if (isDemoMode) {
    areas = DEMO_AREAS as any;
  } else {
    const supabase = await createClient();
    const {
      data: { session },
    } = await supabase.auth.getSession();
    if (!session) {
      redirect("/login");
    }
    areas = await getAreas(session.access_token);
  }

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:justify-between items-start sm:items-center gap-4 mb-6">
        <h1 className="text-3xl font-bold">Manajemen Area</h1>
        <AddAreaButton />
      </div>
      {areas.length === 0 ? (
        <EmptyState
          icon={<LayoutGrid className="h-8 w-8" />}
          title="Belum Ada Area"
          description="Tambahkan area pertama untuk mulai mengorganisir perangkat IoT di gudang Anda."
          action={<AddAreaButton />}
        />
      ) : (
        <div className="rounded-base border-2 border-border shadow-shadow overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Nama Area</TableHead>
                <TableHead>Gudang Induk</TableHead>
                <TableHead className="text-right">Aksi</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {areas.map((area) => (
                <TableRow key={area.id}>
                  <TableCell className="font-medium">{area.name}</TableCell>
                  <TableCell>{area.warehouse?.name || "N/A"}</TableCell>
                  <TableCell className="text-right">
                    <AreaActionButtons area={area} />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}
    </div>
  );
}
