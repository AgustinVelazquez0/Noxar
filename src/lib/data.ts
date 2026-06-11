import { db } from "@/lib/db";

/**
 * Data-access helpers. Reads are wrapped so the app degrades gracefully to
 * empty states when DATABASE_URL is not configured (placeholder mode) instead
 * of crashing. Mutations live in server actions and DO surface errors.
 */

function dbReady() {
  return Boolean(process.env.DATABASE_URL);
}

export async function getProjects(userId: string) {
  if (!dbReady()) return [];
  try {
    return await db.project.findMany({
      where: { userId },
      orderBy: { updatedAt: "desc" },
      include: { _count: { select: { files: true, invoices: true } } },
    });
  } catch (error) {
    console.error("[data] getProjects failed", error);
    return [];
  }
}

export async function getProject(userId: string, id: string) {
  if (!dbReady()) return null;
  try {
    return await db.project.findFirst({
      where: { id, userId },
      include: {
        files: { orderBy: { createdAt: "desc" } },
        deliveryLinks: { orderBy: { createdAt: "desc" } },
        invoices: { orderBy: { createdAt: "desc" } },
      },
    });
  } catch (error) {
    console.error("[data] getProject failed", error);
    return null;
  }
}

export async function getInvoices(userId: string) {
  if (!dbReady()) return [];
  try {
    return await db.invoice.findMany({
      where: { userId },
      orderBy: { createdAt: "desc" },
      include: { project: { select: { title: true } } },
    });
  } catch (error) {
    console.error("[data] getInvoices failed", error);
    return [];
  }
}

export async function getInvoice(userId: string, id: string) {
  if (!dbReady()) return null;
  try {
    return await db.invoice.findFirst({
      where: { id, userId },
      include: { project: { select: { id: true, title: true } } },
    });
  } catch (error) {
    console.error("[data] getInvoice failed", error);
    return null;
  }
}

/** Public delivery link lookup (no auth). */
export async function getDeliveryByToken(token: string) {
  if (!dbReady()) return null;
  try {
    return await db.deliveryLink.findUnique({
      where: { token },
      include: {
        project: {
          select: {
            title: true,
            bpm: true,
            musicalKey: true,
            genre: true,
            files: { orderBy: { createdAt: "desc" } },
          },
        },
      },
    });
  } catch (error) {
    console.error("[data] getDeliveryByToken failed", error);
    return null;
  }
}

export async function getDashboardStats(userId: string) {
  const empty = { active: 0, pendingDelivery: 0, unpaidInvoices: 0 };
  if (!dbReady()) return empty;
  try {
    const [active, pendingDelivery, unpaidInvoices] = await Promise.all([
      db.project.count({ where: { userId, status: "ACTIVE" } }),
      db.deliveryLink.count({
        where: { project: { userId }, status: "PENDING" },
      }),
      db.invoice.count({
        where: { userId, status: { in: ["SENT", "OVERDUE"] } },
      }),
    ]);
    return { active, pendingDelivery, unpaidInvoices };
  } catch (error) {
    console.error("[data] getDashboardStats failed", error);
    return empty;
  }
}
