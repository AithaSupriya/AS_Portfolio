import { isAdmin } from "../../../auth.js";

export async function POST(request) {
  if (!(await isAdmin(request))) return Response.json({ error: 'Unauthorized' }, { status: 401 });

  const { currentPassword, newPassword } = await request.json();

  if (!currentPassword || currentPassword !== process.env.ADMIN_PASSWORD) {
    return Response.json({ error: 'Current password is incorrect' }, { status: 400 });
  }

  if (!newPassword || newPassword.length < 8) {
    return Response.json({ error: 'New password must be at least 8 characters' }, { status: 400 });
  }

  return Response.json({
    success: true,
    message: `Update ADMIN_PASSWORD in your .env.local to: ${newPassword}`,
    newPassword,
  });
}
