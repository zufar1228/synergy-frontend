import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'

export default function NotFound() {
  return (
    <div className="min-h-svh flex items-center justify-center bg-secondary-background p-4">
      <Card className="border-2 border-border shadow-shadow max-w-md w-full">
        <CardContent className="flex flex-col items-center justify-center p-8 text-center">
          <h1 className="text-8xl font-black mb-4">404</h1>
          <h2 className="text-2xl font-bold mb-2">Halaman Tidak Ditemukan</h2>
          <p className="text-muted-foreground mb-8">
            Sepertinya halaman yang Anda cari telah berpetualang ke tempat lain.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 w-full justify-center">
            <Button asChild className="w-full sm:w-auto">
              <Link href="/dashboard">Kembali ke Beranda</Link>
            </Button>
            <Button asChild variant="neutral" className="w-full sm:w-auto">
              <Link href="/">Halaman Sebelumnya</Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
