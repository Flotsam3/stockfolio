import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { getPasswordValidationError } from "@/libs/authValidation";
import { connectDB } from "@/libs/connectDB";
import { logServerError } from "@/libs/logServerError";
import User from "@/models/User";
import bcrypt from "bcrypt";
import { getServerSession } from "next-auth";

async function getAuthenticatedUserId() {
   const session = await getServerSession(authOptions);

   if (!session || !session.user?.id) {
      return null;
   }

   return session.user.id;
}

export async function PATCH(request: Request) {
   try {
      await connectDB();

      const userId = await getAuthenticatedUserId();
      if (!userId) {
         return Response.json({ error: "Not authenticated" }, { status: 401 });
      }

      const { currentPassword, newPassword } = await request.json();

      if (typeof currentPassword !== "string" || typeof newPassword !== "string" || !currentPassword || !newPassword) {
         return Response.json({ error: "Current and new password are required" }, { status: 400 });
      }

      const passwordError = getPasswordValidationError(newPassword);
      if (passwordError) {
         return Response.json({ error: passwordError }, { status: 400 });
      }

      const user = await User.findById(userId);
      if (!user) {
         return Response.json({ error: "User not found" }, { status: 404 });
      }

      if (!user.password) {
         return Response.json({ error: "Password changes are only available for email/password accounts" }, { status: 400 });
      }

      const isValidPassword = await bcrypt.compare(currentPassword, user.password);
      if (!isValidPassword) {
         return Response.json({ error: "Current password is incorrect" }, { status: 403 });
      }

      user.password = await bcrypt.hash(newPassword, 12);
      await user.save();

      return Response.json({ message: "Password updated successfully" }, { status: 200 });
   } catch (error) {
      logServerError("Update account password failed", error);
      return Response.json({ msg: "Server error!" }, { status: 500 });
   }
}
