/**
 * @file page.tsx
 * @purpose Management page for users — list, create, edit, delete
 * @usedBy Next.js app router (/management/users)
 * @deps UsersActions, lib/api, supabase/server
 * @exports UsersPage (default)
 * @sideEffects API calls (getUsers)
 */

// frontend/app/(main)/management/users/page.tsx
import { cookies } from "next/headers";
import { getUsers, User } from "@/lib/api";
import {
  InviteUserButton,
  UserActionButtons,
} from "@/components/actions/UserActions";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { format } from "date-fns";
import { cache } from "react";
import { Separator } from "@/components/ui/separator";
import TelegramManager from "@/components/telegram/TelegramManager";
import { DEMO_USERS } from "@/lib/demo/mock-data";
import { EmptyState } from "@/components/shared/EmptyState";
import { Users } from "lucide-react";

const getCachedUsers = cache(async (token: string) => {
  return await getUsers(token);
});

export default async function ManageUsersPage() {
  const cookieStore = await cookies();
  const isDemoMode = cookieStore.get('demo-mode')?.value === 'true';

  let users: User[] = [];

  if (isDemoMode) {
    users = DEMO_USERS as any;
  } else {
    const supabase = await createClient();
    const {
      data: { session },
    } = await supabase.auth.getSession();
    if (!session) return redirect("/login");
    users = await getCachedUsers(session.access_token);
  }

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:justify-between items-start sm:items-center gap-4 mb-6">
        <h1 className="text-3xl font-bold">Manajemen Pengguna</h1>
        <InviteUserButton />
      </div>

      {users.length === 0 ? (
        <EmptyState
          icon={<Users className="h-8 w-8" />}
          title="Belum Ada Pengguna"
          description="Undang pengguna pertama untuk mulai mengelola tim Anda."
          action={<InviteUserButton />}
        />
      ) : (
        <div className="rounded-base border-2 border-border shadow-shadow overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Email</TableHead>
                <TableHead>Peran</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Terakhir Login</TableHead>
                <TableHead className="text-right">Aksi</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {users.map((user) => {
                const isInactive =
                  user.banned_until && new Date(user.banned_until) > new Date();
                return (
                  <TableRow key={user.id}>
                    <TableCell className="font-medium">{user.email}</TableCell>
                    <TableCell>
                      <Badge
                        variant={user.role === "admin" ? "default" : "neutral"}
                      >
                        {user.role}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge variant={isInactive ? "neutral" : "success"}>
                        {isInactive ? "Nonaktif" : "Aktif"}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      {user.last_sign_in_at
                        ? format(new Date(user.last_sign_in_at), "dd MMM yyyy")
                        : "Belum Pernah"}
                    </TableCell>
                    <TableCell>
                      <UserActionButtons user={user} />
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </div>
      )}

      {/* Separator */}
      <Separator className="my-8" />

      {/* Telegram Integration Section */}
      <div>
        <h2 className="text-2xl font-bold mb-4">Integrasi Grup Telegram</h2>
        <TelegramManager />
      </div>
    </div>
  );
}
