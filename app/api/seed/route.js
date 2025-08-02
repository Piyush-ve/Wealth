import { seedTransactions } from "@/actions/seed";

export async function GET() {
  // 🔐 Prevent running seeding logic on production (Vercel build or runtime)
  if (process.env.NODE_ENV === "production") {
    return Response.json({
      success: false,
      message: "Seeding is disabled in production.",
    }, { status: 403 });
  }

  const result = await seedTransactions();
  return Response.json(result);
}
