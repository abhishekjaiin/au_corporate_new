/**
 * The visitor's two-letter country code, from the header Vercel adds to every
 * request. The enquiry popup uses it to preselect the phone country code. Only
 * the country is returned, and nothing is stored. Empty outside Vercel.
 */
export async function GET(request: Request) {
  const country = request.headers.get("x-vercel-ip-country") ?? ""
  // Never cached: the answer differs for each visitor.
  return Response.json({ country }, { headers: { "Cache-Control": "private, no-store" } })
}
