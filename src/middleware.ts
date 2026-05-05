import { withAuth } from 'next-auth/middleware'

export default withAuth({
  pages: {
    signIn: '/admin/login',
  },
})

export const config = {
  // On protège tout /admin, MAIS on ignore l'API d'upload pour ne pas casser le fichier
  matcher: ["/admin/:path*", "/api/admin/((?!upload).*)"],
}