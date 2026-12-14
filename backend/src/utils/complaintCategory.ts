export function parseComplaintCategory(
  complaintFromDatabase: string | null | undefined,
): string | null {
  if (!complaintFromDatabase) return null;


  try {
    const parsed = JSON.parse(complaintFromDatabase);

    if (typeof parsed === "string") {
    return parsed.trim().replace(/_/g, " ");
    }
    if (Array.isArray(parsed)) 
          return parsed.map((item)=> item.replace(/_/g, " ").trim()).join(", ");
  } catch { 
    return complaintFromDatabase;
  }

  return complaintFromDatabase;
}