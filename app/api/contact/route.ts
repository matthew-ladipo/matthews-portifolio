import { createContactHandler } from "@/lib/contact-handler"

const handleContactPost = createContactHandler()

export async function POST(req: Request) {
  return handleContactPost(req)
}
